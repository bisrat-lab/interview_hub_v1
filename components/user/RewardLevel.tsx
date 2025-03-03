import { Baby, Rocket, Zap, Trophy, Star, Crown, Sword, Shield } from 'lucide-react';

export const getRewardLevel = (points: number) => {
  if (points < 20) return { level: "Rookie Coder", icon: <Baby className="w-6 h-6" /> };
  if (points < 50) return { level: "Code Explorer", icon: <Rocket className="w-6 h-6" /> };
  if (points < 100) return { level: "Bug Slayer", icon: <Zap className="w-6 h-6" /> };
  if (points < 200) return { level: "Algorithm Ninja", icon: <Sword className="w-6 h-6" /> };
  if (points < 500) return { level: "Stack Overflow Guru", icon: <Shield className="w-6 h-6" /> };
  if (points < 1000) return { level: "Code Wizard", icon: <Star className="w-6 h-6" /> };
  return { level: "Legendary Hacker", icon: <Crown className="w-6 h-6" /> };
};