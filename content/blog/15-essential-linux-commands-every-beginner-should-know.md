---
title: "15 Essential Linux Commands Every Beginner Should Know"
date: "2026-12-03T16:02:44+05:45"
date_modified: "2026-12-26"
excerpt: Learn 15 essential Linux commands for beginners, including file management, directory navigation, system updates, and disk monitoring.
seo_title: "15 Essential Linux Commands Every Beginner Should Know"
seo_description: Learn 15 essential Linux commands for beginners, including file management, directory navigation, system updates, and disk monitoring.
category: Linux
image: /images/blog/15-essential-linux-commands.webp
image_alt: Ubuntu terminal running Fastfetch on a laptop
image_width: 1308
image_height: 873
published: true
---

**Reading time:** 6 minutes

**Difficulty:** Beginner

## Introduction

Linux is one of the most popular operating systems used by developers, system administrators, cybersecurity professionals, and technology enthusiasts.

One of the most powerful features of Linux is its command-line interface (CLI). It allows users to interact with the operating system using simple text-based commands.

If you are new to Linux or Ubuntu, learning basic terminal commands will make your work easier and more efficient.

This Linux command line tutorial covers 15 basic commands for navigating files, managing packages, and checking system information. If you still need to install Ubuntu, start with [this beginner's Ubuntu installation guide](/blog/how-to-install-ubuntu-on-your-pc/).

## 1. pwd - Print Working Directory

The `pwd` command displays your current working directory.

```bash
pwd
```

It helps you understand your current location in the Linux file system.

## 2. ls - List Files and Directories

The `ls` command displays files and folders in the current directory.

```bash
ls
ls -l
ls -a
```

- `ls`: Lists files and folders.
- `ls -l`: Displays detailed information.
- `ls -a`: Displays hidden files.

## 3. cd - Change Directory

The `cd` command allows you to navigate between directories.

```bash
cd Documents
cd ..
cd ~
```

- `cd Documents`: Opens the Documents directory.
- `cd ..`: Moves to the parent directory.
- `cd ~`: Returns to your home directory.

## 4. mkdir - Create a Directory

Use this command to create a new folder.

```bash
mkdir MyProject
```

## 5. touch - Create a File

The `touch` command creates an empty file.

```bash
touch index.html
```

## 6. cp - Copy Files

The `cp` command copies files and directories.

```bash
cp file.txt backup.txt
```

To copy a directory:

```bash
cp -r folder backup-folder
```

Use `-r` only when you intend to copy the entire directory tree; check the destination path before running it.

## 7. mv - Move or Rename Files

The `mv` command is used to move or rename files.

```bash
mv old.txt new.txt
mv file.txt Documents/
```

## 8. rm - Remove Files

The `rm` command deletes files.

```bash
rm file.txt
```

Be careful when using this command because deleted files may not be recoverable.

Avoid adding recursive or force options unless you understand exactly which files the command will remove. Check the path with `pwd` and `ls` first.

## 9. cat - Display File Contents

The `cat` command displays the contents of a text file.

```bash
cat notes.txt
```

## 10. sudo - Execute Commands with Administrative Privileges

The `sudo` command allows authorized users to execute commands with elevated privileges.

```bash
sudo apt update
```

Always understand a command before running it with administrator privileges.

## 11. apt update - Update Package Information

`apt update` refreshes the local package index; it does not install available upgrades by itself.

```bash
sudo apt update
```

## 12. apt upgrade - Upgrade Installed Packages

`apt upgrade` installs available upgrades for packages on Ubuntu. Review the proposed changes before confirming, especially on a production system.

```bash
sudo apt upgrade
```

## 13. clear - Clear the Terminal

The `clear` command removes previous terminal output from the screen.

```bash
clear
```

## 14. whoami - Display Current Username

This command displays the username of the currently logged-in user.

```bash
whoami
```

## 15. df -h - Check Disk Space

The `df -h` command displays available and used disk space in a human-readable format.

```bash
df -h
```

## Bonus Commands

Check your system's memory usage:

```bash
free -h
```

Check your current network configuration:

```bash
ip addr
```

## Conclusion

Linux terminal commands are essential skills for anyone interested in programming, system administration, networking, or cybersecurity.

Start practicing these commands on Ubuntu or another Linux distribution. With regular practice, you will become more comfortable managing your system through the terminal.

Learning Linux is a valuable step toward becoming a better developer and technology professional.

**Recommended Resource:** [Ubuntu Official Command Line Tutorial](https://ubuntu.com/tutorials/command-line-for-beginners)

For a complete operating-system setup walkthrough, see [how to install Ubuntu on your PC](/blog/how-to-install-ubuntu-on-your-pc/).
