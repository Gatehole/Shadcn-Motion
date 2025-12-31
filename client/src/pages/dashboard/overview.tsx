import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CreditCard,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  ArrowLeftRight,
  Snowflake,
  TrendingUp,
  Eye,
  EyeOff,
  Copy,
  MoreHorizontal,
} from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 }
};

export default function DashboardOverview() {
  const [balanceVisible, setBalanceVisible] = useState(true);

  return (
    <div className="space-y-6">
      <motion.div {...fadeInUp}>
        <Card className="bg-gradient-to-br from-[#2D5A4A] to-[#1a3a2e] text-white border-0">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-white/70 text-sm mb-1">Total Balance</p>
                <div className="flex items-center gap-3">
                  <h2 className="text-3xl md:text-4xl font-bold" data-testid="text-total-balance">
                    {balanceVisible ? "$0.00" : "****"}
                  </h2>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-white/70 hover:text-white hover:bg-white/10"
                    onClick={() => setBalanceVisible(!balanceVisible)}
                    data-testid="button-toggle-balance"
                  >
                    {balanceVisible ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                  </Button>
                </div>
                <p className="text-white/50 text-sm mt-1">0.00 USDT</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href="/dashboard/topup">
                  <Button className="bg-white text-[#2D5A4A] hover:bg-white/90" data-testid="button-quick-topup">
                    <Plus className="w-4 h-4 mr-2" />
                    Top Up
                  </Button>
                </Link>
                <Link href="/dashboard/cards">
                  <Button variant="outline" className="border-white/30 text-white hover:bg-white/10" data-testid="button-quick-create-card">
                    <CreditCard className="w-4 h-4 mr-2" />
                    Create Card
                  </Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div {...fadeInUp} transition={{ delay: 0.1 }}>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Cards</p>
                  <p className="text-2xl font-bold mt-1" data-testid="text-active-cards">0</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#7BC9A6]/20 flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-[#7BC9A6]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div {...fadeInUp} transition={{ delay: 0.15 }}>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold mt-1" data-testid="text-monthly-spending">$0.00</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#FF6B35]/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-[#FF6B35]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div {...fadeInUp} transition={{ delay: 0.2 }}>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Frozen Cards</p>
                  <p className="text-2xl font-bold mt-1" data-testid="text-frozen-cards">0</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#0066FF]/20 flex items-center justify-center">
                  <Snowflake className="w-6 h-6 text-[#0066FF]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div {...fadeInUp} transition={{ delay: 0.25 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
              <CardTitle className="text-lg">Recent Transactions</CardTitle>
              <Link href="/dashboard/transactions">
                <Button variant="ghost" size="sm" data-testid="button-view-all-transactions">
                  View All
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <ArrowLeftRight className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground" data-testid="text-no-transactions">No transactions yet</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Your transaction history will appear here
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div {...fadeInUp} transition={{ delay: 0.3 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
              <CardTitle className="text-lg">Your Cards</CardTitle>
              <Link href="/dashboard/cards">
                <Button variant="ghost" size="sm" data-testid="button-view-all-cards">
                  View All
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <CreditCard className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground" data-testid="text-no-cards">No cards created</p>
                <p className="text-sm text-muted-foreground mt-1 mb-4">
                  Create your first virtual card to get started
                </p>
                <Link href="/dashboard/cards">
                  <Button className="bg-[#2D5A4A]" data-testid="button-create-first-card">
                    <Plus className="w-4 h-4 mr-2" />
                    Create Card
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div {...fadeInUp} transition={{ delay: 0.35 }}>
        <Card className="bg-[#F5F5F5] border-0">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <Badge className="bg-[#7BC9A6] text-white mb-2">Verification</Badge>
                <h3 className="text-lg font-semibold">Unlock Higher Limits</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Complete selective disclosure verification to increase your spending limits
                </p>
              </div>
              <Link href="/dashboard/settings">
                <Button variant="outline" data-testid="button-verify-identity">
                  Verify Now
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
