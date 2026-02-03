import { NextResponse } from "next/server";

const featureWork = [
  {
    title: "Road Damage Detection and Alert System",
    description:
      "A web-based system that allows citizens to upload road damage images with location data and enables authorities to track and resolve complaints efficiently.",
    roles: ["Full Stack Development", "Computer Vision"],
    image: "/images/feature-work/road.jpg",
    demoUrl: "#",
    githubUrl: "https://github.com/SimonJacobDev/road-damage-detection"
  },
  {
    title: "Deepfake Detection System",
    description:
      "A machine learning–based web application that detects deepfake images, videos, and audio, providing real-time analysis and results to users.",
    roles: ["Machine Learning", "Full Stack Development"],
    image: "/images/feature-work/deepfake.jpg",
    demoUrl: "#",
    githubUrl: "https://github.com/SimonJacobDev/deepfake-detection"
  },
  {
    title: "Autonomous Telepresence Robot (tBot)",
    description:
      "A mobile web interface for joystick-based and autonomous robot navigation using ROS, with a centralized dashboard for robot fleet management.",
    roles: ["Web Development", "Robotics", "ROS"],
    image: "/images/feature-work/tbot.jpg",
    demoUrl: "#",
    githubUrl: "https://github.com/SimonJacobDev/telepresence-robot"
  }
];

export const GET = async () => {
  return NextResponse.json({
    featureWork
  });
};
