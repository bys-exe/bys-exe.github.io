---
title: Homelab
description: home server i made for storing images
pubDate: 2026-11-10
---

This is an self-hosted homelab running on my old laptop which got repurposed as an home server, i built it to replace especially google photos because of its 15gb limit and for privacy anddd for fun

im making this blog post for archiving what i did, if you want a guide/tutorial check on youtube about homelabs!

## Why did i do this

I always saw youtube videos about self hosting and got interested in it, I have tons of personal photos (~150gb of photos) in my external hard drive and i wanted get access to them anywhere in my mobile/laptop like google photos and it gave me the perfect opputunity to turn my old laptop into an server :p

## info about my laptop

i got (stole) this laptop from my dad's office like 10 years ago (very old), it is an sony vaio (You probably never heard of this because it's very old and discontinued now xD) and It has 512gb HDD storage with 4gb ram

![Neofetch of laptop](./images/NEOFETCH.png)

## containers that run in my server

The entire server works through docker compose files and i got the below docker containers for basic thingz

| Service       | Purpose                                                                  |
| ------------- | ------------------------------------------------------------------------ |
| **Immich**    | Self-hosted photo & video backup (Google Photos open source alternative) |
| **Homepage**  | Displays all services in my server very aestheticly                      |
| **Tailscale** | Secure remote access via VPN mesh network (Can use immich anywhere)      |

---

## More about the services that i used

### Immich

It is an google photos alternative which can be self hosted
in our devices with all the features of google photos and
even gives us some machine learning stuff to organize photos
better. It even has backup techniques and is open source with constant updates from the community which is nice

**Access:** i use `http://<server-ip>:2283` on local network, or via Tailscale IP if im elsewhere

below is an screenshot of immich homepage so u get an idea on how it looks (just like google photos)

![Immich Screenshot](./images/immich-1.png)

### Homepage Dashboard

This is like a hub of sorts like home assistant but with
all the services we use. It has most of the things so its useful. We can know easily if something is down and it looks cool

**Access:** i use `http://<server-ip>:3000` or tailscale ip.

![Homepage Screenshot](./images/server-dashboard.png)

### Tailscale

Tailscale acts like a vpn which lets me connect to my home internet from anywhere, i cannt set an static ip or port forward with my airtel router so this was a life saver :p i even use it to connect to main laptop with termux on phone - I LOVE YOU TAILSCALE <3

---

## Conclusion

okay so if u wanna make your own server DO IT its fun but as a side note dont forget about the 3-2-1 rule if you are storing imp data cuz I EXPERIENCED IT, my hdd died and i had to suffer to retrive my data (somehow did it) and i dont want you to suffer like i did so look it up online if u dont know what the rule is, the sunk cost fallacy was too high for me to go back to normal so i remade the server and set up everything again that was in this blog post with another hdd i had lying around in home

## References/Docs to get started

- [Immich Documentation](https://docs.immich.app)
- [Tailscale Documentation](https://tailscale.com/kb)
- [Docker Documentation](https://docs.docker.com)

## Credits

[This video](https://youtu.be/46T4cDQBkDs?si=KF4a3ur_XNCVa-ZV) finally pushed me to make the server so thank u
