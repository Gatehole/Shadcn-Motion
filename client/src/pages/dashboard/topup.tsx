import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Copy,
  QrCode,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowRight,
  Wallet,
  RefreshCw,
} from "lucide-react";
import { SiBitcoin, SiEthereum, SiTether } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";

interface CryptoOption {
  id: string;
  name: string;
  symbol: string;
  network: string;
  icon: React.ReactNode;
  color: string;
  address: string;
  minDeposit: number;
}

const cryptoOptions: CryptoOption[] = [
  {
    id: "usdt-trc20",
    name: "Tether",
    symbol: "USDT",
    network: "TRC20",
    icon: <SiTether className="w-6 h-6" />,
    color: "#26A17B",
    address: "TYour...Address",
    minDeposit: 10,
  },
  {
    id: "usdt-erc20",
    name: "Tether",
    symbol: "USDT",
    network: "ERC20",
    icon: <SiTether className="w-6 h-6" />,
    color: "#26A17B",
    address: "0xYour...Address",
    minDeposit: 50,
  },
  {
    id: "usdc-erc20",
    name: "USD Coin",
    symbol: "USDC",
    network: "ERC20",
    icon: <div className="w-6 h-6 rounded-full bg-[#2775CA] flex items-center justify-center text-white text-xs font-bold">$</div>,
    color: "#2775CA",
    address: "0xYour...Address",
    minDeposit: 50,
  },
  {
    id: "btc",
    name: "Bitcoin",
    symbol: "BTC",
    network: "Bitcoin",
    icon: <SiBitcoin className="w-6 h-6" />,
    color: "#F7931A",
    address: "bc1q...address",
    minDeposit: 0.0005,
  },
  {
    id: "eth",
    name: "Ethereum",
    symbol: "ETH",
    network: "Ethereum",
    icon: <SiEthereum className="w-6 h-6" />,
    color: "#627EEA",
    address: "0xYour...Address",
    minDeposit: 0.01,
  },
];

const quickAmounts = [25, 50, 100, 250, 500, 1000];

interface DepositHistory {
  id: string;
  amount: number;
  currency: string;
  status: "pending" | "completed" | "failed";
  date: string;
  txHash: string;
}

export default function TopUpPage() {
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoOption>(cryptoOptions[0]);
  const [amount, setAmount] = useState("");
  const [deposits] = useState<DepositHistory[]>([]);
  const { toast } = useToast();

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(selectedCrypto.address);
    toast({ title: "Address copied to clipboard" });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case "failed":
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold" data-testid="text-topup-title">Top Up</h2>
        <p className="text-muted-foreground">Add funds to your account using cryptocurrency</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Select Cryptocurrency</CardTitle>
              <CardDescription>Choose the currency and network you want to deposit</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cryptoOptions.map((crypto) => (
                  <motion.div
                    key={crypto.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedCrypto(crypto)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                      selectedCrypto.id === crypto.id
                        ? "border-[#2D5A4A] bg-[#2D5A4A]/5"
                        : "border-border hover:border-muted-foreground/50"
                    }`}
                    data-testid={`button-select-crypto-${crypto.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: `${crypto.color}20`, color: crypto.color }}
                      >
                        {crypto.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{crypto.symbol}</span>
                          <Badge variant="secondary" className="text-xs">{crypto.network}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{crypto.name}</p>
                      </div>
                      {selectedCrypto.id === crypto.id && (
                        <CheckCircle2 className="w-5 h-5 text-[#2D5A4A]" />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Deposit Address</CardTitle>
              <CardDescription>
                Send {selectedCrypto.symbol} ({selectedCrypto.network}) to this address
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="w-40 h-40 bg-white border rounded-lg flex items-center justify-center mx-auto md:mx-0">
                  <QrCode className="w-24 h-24 text-muted-foreground" />
                </div>
                <div className="flex-1 space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Wallet Address</p>
                    <div className="flex gap-2">
                      <Input
                        value={selectedCrypto.address}
                        readOnly
                        className="font-mono text-sm"
                        data-testid="input-deposit-address"
                      />
                      <Button variant="outline" onClick={handleCopyAddress} data-testid="button-copy-address">
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                    <div className="flex gap-2">
                      <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0" />
                      <div className="text-sm">
                        <p className="font-medium text-yellow-800">Important</p>
                        <p className="text-yellow-700">
                          Only send {selectedCrypto.symbol} on the {selectedCrypto.network} network. 
                          Minimum deposit: {selectedCrypto.minDeposit} {selectedCrypto.symbol}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Top Up</CardTitle>
              <CardDescription>Select a preset amount</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {quickAmounts.map((amt) => (
                  <Button
                    key={amt}
                    variant={amount === String(amt) ? "default" : "outline"}
                    className={amount === String(amt) ? "bg-[#2D5A4A]" : ""}
                    onClick={() => setAmount(String(amt))}
                    data-testid={`button-quick-amount-${amt}`}
                  >
                    ${amt}
                  </Button>
                ))}
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Or enter custom amount</p>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">$</span>
                  <Input
                    type="number"
                    placeholder="0.00"
                    className="pl-8"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    data-testid="input-custom-amount"
                  />
                </div>
              </div>
              {amount && (
                <div className="p-4 bg-muted rounded-lg">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">You will receive</span>
                    <span className="font-medium">${amount} USD</span>
                  </div>
                  <div className="flex justify-between text-sm mt-2">
                    <span className="text-muted-foreground">Send approximately</span>
                    <span className="font-medium">
                      {selectedCrypto.symbol === "BTC" 
                        ? (Number(amount) / 40000).toFixed(6)
                        : selectedCrypto.symbol === "ETH"
                        ? (Number(amount) / 2500).toFixed(6)
                        : amount
                      } {selectedCrypto.symbol}
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4">
              <CardTitle className="text-base">Recent Deposits</CardTitle>
              <Button variant="ghost" size="icon" data-testid="button-refresh-deposits">
                <RefreshCw className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent>
              {deposits.length === 0 ? (
                <div className="text-center py-8">
                  <Wallet className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground" data-testid="text-no-deposits">
                    No deposits yet
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {deposits.map((deposit) => (
                    <div 
                      key={deposit.id}
                      className="flex items-center justify-between p-3 bg-muted rounded-lg"
                      data-testid={`deposit-${deposit.id}`}
                    >
                      <div className="flex items-center gap-3">
                        {getStatusIcon(deposit.status)}
                        <div>
                          <p className="font-medium text-sm">+${deposit.amount}</p>
                          <p className="text-xs text-muted-foreground">{deposit.date}</p>
                        </div>
                      </div>
                      <Badge variant="secondary">{deposit.currency}</Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
