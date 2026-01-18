// components/StatsCard.js

'use client';
import React, { useRef, useState, useEffect } from "react";
import CountUp from "react-countup";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

const StatsCard = () => {
  const [stats, setStats] = useState([
    { label: "Patients", value: 0 },
    { label: "Doctors", value: 0 },
    { label: "Beds", value: 0 },
    { label: "Medicines", value: 0 },
  ]);

  const cardRef = useRef(null);
  const [startCounting, setStartCounting] = useState(false);

  useEffect(() => {
    // Fetch stats from API
    const fetchStats = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/public/stats');
            const data = await response.json();
            if (data.success) {
                setStats([
                    { label: "Patients", value: data.stats.patients },
                    { label: "Doctors", value: data.stats.doctors },
                    { label: "Beds", value: data.stats.beds },
                    { label: "Medicines", value: data.stats.medicines }, // Placeholder for now
                ]);
            }
        } catch (error) {
            console.error("Failed to fetch stats:", error);
        }
    };
    fetchStats();

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStartCounting(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 } // 30% visible triggers the animation
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (observer && observer.disconnect) {
        observer.disconnect();
      }
    };
  }, []);

  return (
    <div className="py-12 bg-gray-50">

    <Card ref={cardRef} className="w-full max-w-4xl mx-auto shadow-lg hover:shadow-2xl transition-shadow duration-300"
    data-aos="zoom-in" data-aos-duration="1000" 
    >
      <CardHeader>
        <CardTitle className=" text-center text-2xl font-bold">Medical Center Statistics</CardTitle>
        <CardDescription className="text-center text-blue-800">
          Key stats at a glance
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center">
              <span className="text-4xl font-bold text-primary">
                {startCounting ? (
                  <CountUp end={stat.value} duration={5} separator="," />
                ) : (
                  "0+"
                )}
                +
              </span>
              <span className="text-sm text-muted-foreground">{stat.label}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
    </div>
  );
};

export default StatsCard;
