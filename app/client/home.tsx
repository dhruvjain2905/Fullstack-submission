import { useAuth } from "@/hooks/AuthContext";
import UserService from "@/lib/services/user-service";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import HomeTemplate from "../templates/home";

export default function Home() {
  const router = useRouter();
  const { user } = useAuth();
  const [userName, setUserName] = useState("");
  const userService = new UserService();

  useEffect(() => {
    const fetchUserName = async () => {
      try {
        const userData = await userService.getUserById(user?.id || "");
        setUserName(`${userData.first_name} ${userData.last_name}`);
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    if (user?.id) {
      fetchUserName();
    }
  }, [user?.id]);

  const incidents = [
    {
      date: "Most Recent",
      tags: [
        "Addicted to substance",
        "Have no where to stay",
        "Have no one to talk to",
      ],
    },
    {
      date: "February 12, 2025",
      tags: [
        "Follow-up with legal aid or case applications",
        "Need food",
        "Have no where to stay",
      ],
    },
    {
      date: "January 3, 2025",
      tags: ["Need legal assistance", "Need transportation"],
    },
    {
      date: "January 3, 2025",
      tags: ["Need legal assistance", "Need transportation"],
    },
    {
      date: "January 3, 2025",
      tags: ["Need legal assistance", "Need transportation"],
    },
    {
      date: "January 3, 2025",
      tags: ["Need legal assistance", "Need transportation"],
    },
  ];

  return (
    <HomeTemplate
      userName={userName}
      isCaseManager={false}
      incidents={incidents}
    />
  );
}
