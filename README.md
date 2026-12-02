\# ARMORA: 3D Robotic Arm Digital Twin



A software simulation of a 3-DOF robotic arm with a two-finger gripper. A phone controls the arm in real time over the local Wi-Fi network. No physical robot is connected.



\## Features



\- Phone controller with dual joysticks, speed control, gripper slider, Connect, Home, STOP, and REC/PLAY buttons

\- Laptop 3D view with smooth joint motion, joint and TCP readouts, and camera presets

\- Movement recording and playback (20 samples per second, up to 60 seconds)

\- Ping display on the phone

\- Pick-and-place task with three workpieces

\- Landscape layout for the phone



\## Hardware it simulates



\- 3 rotating joints: base, shoulder, elbow (MG995 servos)

\- Two-finger gripper (9G micro servo)



\## Requirements



\- Node.js (LTS version)

\- Laptop and phone on the same Wi-Fi network

\- Internet access (the 3D library loads from a CDN)



\## Setup



```cmd

cd robot-arm-sim

npm install

npm start

```



\## Usage



1\. Laptop: open `http://localhost:3000`.

2\. Phone: open `http://<laptop-ip>:3000/controller.html`, where `<laptop-ip>` is the IPv4 address from `ipconfig` (Wi-Fi adapter).

3\. Phone: tap \*\*Connect\*\*. Move the joysticks to control the arm.



\### Keyboard (laptop)



| Keys | Action |

|------|--------|

| Q / A | Base left / right |

| W / S | Shoulder up / down |

| E / D | Elbow up / down |

| G / F | Gripper open / close |

| T | Start / stop recording |

| Y | Play / stop playback |

| H | Home |

| R | Reset workpieces |



\## Changing the robot dimensions



Open `public/index.html` and edit `ARM\_CONFIG` near the top of the script:



```javascript

const ARM\_CONFIG = {

&#x20; baseHeight: 1.0,

&#x20; upperArmLength: 2.0,

&#x20; forearmLength: 1.8,

&#x20; gripperLength: 0.6,

&#x20; ...

};

```



Joint angle limits are in `JOINT\_LIMITS` in the same file, and the phone has its own copy in `public/controller.html`.



\## Project structure



```

server/server.js        Express + WebSocket server

public/index.html       Laptop 3D simulation

public/controller.html  Phone controller

```

