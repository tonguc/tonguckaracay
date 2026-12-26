---
title: "How to Run an AI Agent on a VPS: Step-by-Step Setup"
slug: "how-to-run-ai-agent-on-vps"
description: "Run an AI agent on a VPS 24/7: pick a size, lock down the server, start the agent with systemd or n8n, then add logs, backups and spending limits."
date: "2026-12-26"
category: "Artificial Intelligence"
tags: ["AI Agent", "VPS Hosting", "n8n", "systemd", "Self-Hosting"]
readTime: "10 min"
featured: false
image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=1200&auto=format&fit=crop&q=80"
translationSlug: "vps-ai-agent-n8n-kurulumu"
faq:
  - question: "How much RAM does an AI agent need on a VPS?"
    answer: "It depends on what runs on the server. A small Python agent that calls a hosted model can idle below 100 MB; ours used about 71 MiB between jobs on December 26, 2026. Browser automation, large files, a database or a local model need far more, so measure your own peak before you choose a plan."
  - question: "Do I need a GPU to run an AI agent on a VPS?"
    answer: "No, not if the agent calls a model through an API, because the model runs on the provider's hardware. You need a GPU, or a lot of memory and patience, only when you host the language model yourself."
  - question: "Can I run an AI agent on a VPS without opening any ports?"
    answer: "Yes, if the agent only makes outgoing connections, for example by polling a chat service or running on a schedule. You then need only SSH access for administration. An agent that receives webhooks or has a web interface needs HTTPS open."
  - question: "Does running an agent on my own VPS keep my data private?"
    answer: "Only partly. Files and logs stay on your server, but any text the agent sends to a hosted model or another API leaves it. Send the minimum, check each provider's data terms, and use a local model if the data must not leave."
  - question: "What happens to the agent when the VPS restarts?"
    answer: "If the agent is a systemd service that you enabled, it starts again on boot. Work that was in progress is lost unless the agent saved its state to disk and knows how to resume or skip it."
---

**Quick Answer:** To run an AI agent on a VPS, create a small Linux server, secure SSH and the firewall, install the agent under its own user, and run it as a service that restarts after a crash or reboot. Store API keys outside the code, limit what the agent can do and spend, and test a backup restore. An agent that calls a hosted model doesn't need a GPU.

This guide uses Ubuntu 24.04 and covers two routes: your own Python agent with systemd, and n8n with Docker. If you haven't decided on hosting yet, read [when a VPS is enough for an AI agent](/en/ai-agent-vps-vs-own-server-comparison) first.

## What a real agent uses

We run the assistant that helps produce this blog on a VPS. It is a Python process that listens to a Telegram chat, calls a hosted language model and pushes finished drafts to GitHub. This is its setup on December 26, 2026:

| Item | Our setup |
|---|---|
| Server | A VPS with ordinary CPUs and no GPU, shared with other projects |
| Agent memory between jobs | About 71 MiB, read from systemd |
| Process manager | systemd, restarts 10 seconds after a crash |
| Incoming ports for the agent | None: it polls Telegram for new messages |
| Deployment | The service restarts by itself when new code reaches the main branch |

The memory figure was taken while the agent was idle, so don't treat it as a peak or a benchmark. It does show why API-based agents rarely need a large server: the heavy computation happens somewhere else.

## 1. Choose a VPS size from what the agent does

| What runs on the server | What drives the size |
|---|---|
| Script or bot that calls a model API | Little: start with the smallest plan your operating system runs well on |
| n8n or a similar workflow tool | Number of parallel workflows and the size of files they load |
| Browser automation | Memory for every open browser session |
| Database or vector search | Memory and disk speed |
| Local language model | Model size; often a GPU server, not a regular VPS |

Pick a provider that lets you resize, offers snapshots, and has a data center where your data is allowed to be. Then watch real usage for a week before you pay for more.

## 2. Secure the server before installing anything

Create a normal user with sudo rights and log in with an SSH key. Keep your current session open while you test the new login in a second window, or you may lock yourself out.

```bash
# on the server, as root
adduser deploy
usermod -aG sudo deploy
rsync --archive --chown=deploy:deploy ~/.ssh /home/deploy
```

If your provider already gave you a sudo user such as `ubuntu` with your key, use that and skip this step. If you log in with a password today, add your public key first with `ssh-copy-id`.

Once key login works for the new user, turn off password login:

```bash
echo "PasswordAuthentication no" | sudo tee /etc/ssh/sshd_config.d/00-keys-only.conf
sudo sshd -t && sudo systemctl reload ssh
sudo sshd -T | grep -i passwordauthentication   # should say "no"
```

Then allow SSH and switch on the firewall. If your SSH port is not 22, allow that port instead of `OpenSSH`, or you will be locked out:

```bash
sudo ufw allow OpenSSH
sudo ufw enable
sudo ufw status
```

Ubuntu applies security updates automatically through the [unattended-upgrades package](https://ubuntu.com/server/docs/how-to/software/automatic-updates/), which is installed by default. Confirm that it is present on your provider's image.

## 3. Route A: run your own Python agent with systemd

Use this route when the agent is your own code. The example assumes that your program starts with `agent.py` and has a `requirements.txt`.

Give the agent its own system user, so a mistake or an injected instruction can't use your admin rights:

```bash
cd /
sudo apt update && sudo apt install -y git python3-venv
sudo adduser --system --group --home /opt/agent agent
sudo -u agent git clone https://github.com/you/your-agent.git /opt/agent/app
sudo -u agent python3 -m venv /opt/agent/venv
sudo -u agent /opt/agent/venv/bin/pip install -r /opt/agent/app/requirements.txt
sudo -u agent mkdir -p /opt/agent/data
```

Keep API keys in a file that only root can read, never in the repository:

```bash
sudo install -m 600 /dev/null /etc/agent.env
sudo nano /etc/agent.env   # MODEL_API_KEY=...
```

Create `/etc/systemd/system/agent.service`:

```ini
[Unit]
Description=AI agent
After=network-online.target
Wants=network-online.target

[Service]
User=agent
WorkingDirectory=/opt/agent/app
EnvironmentFile=/etc/agent.env
ExecStart=/opt/agent/venv/bin/python agent.py
Restart=always
RestartSec=10
MemoryMax=1G
NoNewPrivileges=true
PrivateTmp=true
ProtectHome=true
ProtectSystem=strict
ReadWritePaths=/opt/agent/data

[Install]
WantedBy=multi-user.target
```

`Restart=always` brings the process back [when it exits or crashes](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html). `ProtectSystem=strict` makes the file system read-only for the agent except for the data folder and a private `/tmp`, so make your program write its files to `/opt/agent/data`. Change `MemoryMax` to fit your own measurements.

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now agent
systemctl status agent
journalctl -u agent -f
```

Finally, run `sudo reboot`, log in again and check that the agent came back without help.

## 4. Route B: run an AI agent with n8n and Docker

n8n suits agents that connect existing services: read an email, ask a model, update a CRM. You build the flow in a browser instead of maintaining code.

1. Install Docker Engine from [Docker's Ubuntu instructions](https://docs.docker.com/engine/install/ubuntu/).
2. Create a subdomain such as `n8n.example.com` with an A record that points to the server.
3. Allow web traffic: `sudo ufw allow 80,443/tcp`.
4. Create a project folder with a `local-files` folder inside it, then copy the `.env` and `compose.yaml` files from [n8n's Docker Compose guide](https://docs.n8n.io/hosting/installation/server-setups/docker-compose). They include a proxy that handles the HTTPS certificate.
5. Fill in the domain, time zone and email address, then run `sudo docker compose up -d`.
6. Open the address straight away and create the owner account.

Two details cause most of the trouble later:

- **The data volume holds the encryption key.** n8n stores its SQLite database and the key that protects your saved credentials in `n8n_data`. If you back up the workflows but lose the key, you will have to enter the credentials again.
- **Docker ports ignore ufw.** Docker's documentation warns that [published container ports bypass ufw rules](https://docs.docker.com/engine/network/packet-filtering-firewalls/#docker-and-ufw). Bind internal services to `127.0.0.1`, as n8n's file does for port 5678.

n8n itself [recommends self-hosting for expert users](https://docs.n8n.io/hosting/installation/server-setups/docker-compose). If nobody on your team will look after a server, use the hosted version.

## 5. Put limits on the agent

A server that runs all night will also repeat a mistake all night. Set these limits before you leave it alone:

- **Spending:** set a budget or usage limit in the model provider's console, and a maximum number of steps per task in the agent.
- **Permissions:** give each API key only the access that task needs. Use a separate key for the agent, so you can revoke it alone.
- **Approval:** let the agent draft, and have a person confirm payments, deletions and messages to customers.
- **Untrusted text:** emails, web pages and documents can contain instructions aimed at the agent. The [OWASP AI Agent Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html) covers this and other agent risks.

## 6. Handle restarts, backups and updates

A service manager restarts the process, not the job. Our agent once needed a fix for exactly this: a deployment restarted it in the middle of a long task and the work disappeared. It now writes the current job to a small file and starts that job again once after a restart. If a task sends messages or spends money, record what is already done so that a repeat doesn't do it twice.

For the rest, keep a short routine:

| Task | How often | What proves it works |
|---|---|---|
| Copy the data folder or volume to another location | Daily, or as often as you can afford to lose data | A restore on a test server |
| Check for failures | Automatically, with an alert to your phone or email | Stop the service and see whether you are told |
| Update the agent or n8n | On a schedule, after a backup | The same test task passes before and after |
| Review logs and spend | Weekly | No unknown tasks or sudden jumps |

Don't write secrets or full customer messages to the logs. For n8n, an update is `sudo docker compose pull`, `sudo docker compose down` and `sudo docker compose up -d`, run in the project folder.

## Checklist before you leave it running

- SSH works with a key and password login is off
- Only the ports you need are open, checked from outside the server
- The agent runs under its own user or container
- Keys are outside the code and can be revoked one by one
- Spending and step limits are set
- The agent survived a reboot
- A backup was restored successfully
- Someone receives an alert when it stops

## Which route should you take?

Choose systemd if you have your own code and want the fewest moving parts. Choose n8n if the work is mostly connecting services and non-developers need to see the flow. Skip the VPS if nobody will maintain it: a [managed cloud platform](/en/ai-agent-vps-vs-own-server-comparison#vps-vs-cloud-for-ai-agents) takes most of the server work off your list.

If you'd like a second pair of eyes on your setup or help choosing the first process to automate, see [AI automation consulting](/en/services/ai-solutions) or [get in touch](/en/contact).

*Commands and sources checked on December 26, 2026.*
