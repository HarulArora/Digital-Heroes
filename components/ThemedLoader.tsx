'use client';

import { 
  CreditCard, 
  BarChart3, 
  Target, 
  Loader2, 
  Users, 
  Trophy, 
  Heart, 
  Banknote 
} from 'lucide-react';

interface LoaderProps {
  className?: string;
  size?: number;
  color?: string;
}

export function SubIcon({ className, size = 24, color }: LoaderProps) {
  return <CreditCard className={className} size={size} color={color} />;
}

export function AnalyticsIcon({ className, size = 24, color }: LoaderProps) {
  return <BarChart3 className={className} size={size} color={color} />;
}

export function ScoreIcon({ className, size = 24, color }: LoaderProps) {
  return <Target className={className} size={size} color={color} />;
}

export function UsersIcon({ className, size = 24, color }: LoaderProps) {
  return <Users className={className} size={size} color={color} />;
}

export function DrawsIcon({ className, size = 24, color }: LoaderProps) {
  return <Trophy className={className} size={size} color={color} />;
}

export function CharityIcon({ className, size = 24, color }: LoaderProps) {
  return <Heart className={className} size={size} color={color} />;
}

export function PayoutIcon({ className, size = 24, color }: LoaderProps) {
  return <Banknote className={className} size={size} color={color} />;
}

export function DefaultIcon({ className, size = 24, color }: LoaderProps) {
  return <Loader2 className={className} size={size} color={color} />;
}
