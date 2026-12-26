---
title: How to Install Ubuntu on Your PC – A Complete Beginner's Guide
date: "2026-12-24T11:08:00+05:45"
date_modified: "2026-12-26"
excerpt: A practical Ubuntu installation guide for beginners, from checking PC requirements and creating a bootable USB to installation and troubleshooting.
seo_title: "Install Ubuntu on PC: Beginner's Guide | ROHIT.DEV"
seo_description: Learn how to install Ubuntu on a PC, check system requirements, create a bootable USB, choose BIOS or UEFI boot options, and troubleshoot common setup problems.
category: Linux & Operating Systems
image: /images/blog/ubuntu-open-source-open-possibilities.webp
image_alt: Ubuntu desktop on a laptop beside Ubuntu branding and the text “Open Source. Open Possibilities.”
image_width: 1672
image_height: 941
published: true
---

**Reading time:** 8–10 minutes

## Introduction

Ubuntu is one of the most popular Linux distributions, known for its simplicity, security, stability, and open-source ecosystem. Whether you are a student, developer, or technology enthusiast, Ubuntu provides a powerful environment for learning programming, developing applications, managing servers, and exploring Linux.

In this guide, I'll walk you through installing Ubuntu on your PC, from downloading the ISO file to completing the initial system setup.

## 1. What You Need Before Installing Ubuntu

Before starting the installation, make sure you have:

- A compatible PC or laptop and at least 25 GB of available storage for Ubuntu Desktop. Check the current release's requirements before installing because requirements can change.
- A USB flash drive; Ubuntu recommends 12 GB or larger for its current desktop installation guide.
- A stable internet connection.
- An Ubuntu ISO image.
- A USB creation tool such as [balenaEtcher](https://etcher.balena.io/) or Rufus.
- A backup of your important files.

**Important:** Installing Ubuntu alongside Windows or replacing an existing operating system involves partitioning your storage. Always back up important data before proceeding.

For the latest requirements and device compatibility guidance, see the [official Ubuntu Desktop installation guide](https://canonical-ubuntu-desktop-documentation.readthedocs-hosted.com/en/latest/tutorial/install-ubuntu-desktop/).

## 2. Download Ubuntu

First, visit the official Ubuntu website:

https://ubuntu.com/download/desktop

Download the latest stable Ubuntu Desktop ISO image.

Save the downloaded ISO file to your computer.

## 3. Create a Bootable USB Drive

You need to make your USB drive bootable before installing Ubuntu.

1. Connect your USB flash drive.
2. Open the USB creation tool and select your USB device.
3. Choose the downloaded Ubuntu ISO image.
4. Start writing the image and wait for the tool to finish.

**Warning:** Creating a bootable USB will erase the existing data on that USB drive.

Do not copy the ISO file onto the USB as an ordinary file; use the tool's image-writing process. If available, verify the ISO checksum using Ubuntu's download instructions before writing it.

## 4. Boot Your PC from the USB Drive

After creating the bootable USB:

1. Restart your computer.
2. Open the boot menu using your manufacturer's boot key.
3. Select the USB flash drive. On UEFI systems, choose the entry labeled with `UEFI` if your boot menu shows separate options.
4. Wait for the Ubuntu boot screen to appear.

Common boot menu keys include F12, F9, F8, Esc, and F11, depending on the manufacturer. The one-time boot menu is usually safer than changing persistent firmware settings. BIOS/UEFI screens and key names vary by device; check your computer manufacturer's instructions if needed.

## 5. Start the Ubuntu Installation

Once Ubuntu starts, choose the installation option.

Follow the setup instructions:

- Select your preferred language.
- Choose your keyboard layout.
- Connect to the internet if available.
- Select your preferred installation type.
- Review the installation options carefully.

If you want to keep Windows, select the appropriate dual-boot option when offered. If you want to replace Windows entirely, understand that this can erase your existing data.

Read the storage and partition summary before confirming. If the installer offers an option to erase a disk, stop and verify that it is the intended drive; this can remove existing files and operating systems.

## 6. Configure Your User Account

During installation, Ubuntu will ask you to configure your account.

Enter:

- Your name.
- Your computer's hostname.
- Your username.
- A strong password.

Choose a secure password that you can remember.

## 7. Complete the Installation

After reviewing your installation choices:

1. Start the installation.
2. Wait while Ubuntu copies the required files.
3. Follow any remaining setup instructions.
4. Restart your PC when prompted.
5. Remove the USB drive when instructed.

Congratulations! Ubuntu is now installed on your computer.

## 8. Essential Things to Do After Installing Ubuntu

After your first login, I recommend completing these basic tasks.

### Update your system

Open Terminal and execute:

```bash
sudo apt update && sudo apt upgrade -y
```

### Install essential development tools

```bash
sudo apt install git curl wget build-essential -y
```

### Check your Ubuntu version

```bash
lsb_release -a
```

### Explore the Ubuntu desktop

Explore Settings, Files, Terminal, Software, and the application launcher to become familiar with the environment.

## 9. Troubleshooting Common Installation Problems

### The USB drive does not appear in the boot menu

Recreate the USB with the Ubuntu ISO, try another USB port, and open the device's one-time boot menu again. Confirm that you selected the USB entry that matches the computer's boot mode. If it still does not appear, consult the manufacturer's boot instructions rather than changing firmware options at random.

### The installer cannot find the internal drive

Some PCs use storage-controller settings that affect whether Linux installers can see a disk. Do not switch controller modes without understanding the effect: Windows may stop booting until its storage drivers are configured. Check the computer manufacturer's guidance or Ubuntu's official support documentation first.

### The installer freezes or the display is blank

Restart and check whether the boot menu offers a safe graphics option. Try a different display connection if available, and verify that the ISO was downloaded correctly before recreating the USB.

### The installation fails or the PC boots back into the installer

Review the installer's final messages, confirm the target disk has enough free space, and remove the USB only when prompted after the installation restart. If the problem continues, note the exact error and use Ubuntu's official support resources.

## 10. Final Thoughts

Ubuntu is an excellent operating system for students, developers, and anyone interested in open-source technology.

Installing Ubuntu is a great first step toward understanding Linux, learning terminal commands, developing applications, and exploring system administration.

If you are starting your journey with Linux, take your time, experiment with different tools, and keep learning. After setup, continue with [15 essential Linux commands for beginners](/blog/15-essential-linux-commands-every-beginner-should-know/).

**Happy Linux learning!**

---

## About the Author

I'm [Rohit Dhungel](/about-rohit-dhungel/), a software developer, IT student, and technology enthusiast interested in Linux, web development, artificial intelligence, and automation. Through this blog, I share practical tutorials and technical knowledge based on my learning and development journey.
