import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  CreditCard,
  Eye,
  EyeOff,
  Copy,
  Snowflake,
  Trash2,
  MoreVertical,
  Check,
  Wallet,
} from "lucide-react";
import { SiVisa } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";

interface VirtualCard {
  id: string;
  name: string;
  last4: string;
  expiry: string;
  cvv: string;
  fullNumber: string;
  status: "active" | "frozen";
  balance: number;
  currency: string;
}

function VirtualCardDisplay({ 
  card, 
  showDetails, 
  onToggleDetails,
  onCopy,
  onFreeze,
  onDelete 
}: { 
  card: VirtualCard;
  showDetails: boolean;
  onToggleDetails: () => void;
  onCopy: (text: string, label: string) => void;
  onFreeze: () => void;
  onDelete: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative"
    >
      <div className={`relative w-full aspect-[1.586/1] rounded-xl p-6 text-white overflow-hidden ${
        card.status === "frozen" 
          ? "bg-gradient-to-br from-gray-400 to-gray-600" 
          : "bg-gradient-to-br from-[#2D5A4A] to-[#1a3a2e]"
      }`}>
        <div className="absolute top-4 right-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10" data-testid={`button-card-menu-${card.id}`}>
                <MoreVertical className="w-5 h-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onToggleDetails} data-testid={`menu-toggle-details-${card.id}`}>
                {showDetails ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
                {showDetails ? "Hide Details" : "Show Details"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onFreeze} data-testid={`menu-freeze-${card.id}`}>
                <Snowflake className="w-4 h-4 mr-2" />
                {card.status === "frozen" ? "Unfreeze Card" : "Freeze Card"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onDelete} className="text-destructive" data-testid={`menu-delete-${card.id}`}>
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Card
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {card.status === "frozen" && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-white/20 text-white">
              <Snowflake className="w-3 h-3 mr-1" />
              Frozen
            </Badge>
          </div>
        )}

        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-center justify-between mb-4">
            <Wallet className="w-8 h-8 text-white/50" />
            <SiVisa className="w-12 h-12 text-white/80" />
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-xs text-white/50 mb-1">Card Number</p>
              <div className="flex items-center gap-2">
                <p className="font-mono text-lg tracking-wider" data-testid={`text-card-number-${card.id}`}>
                  {showDetails ? card.fullNumber.replace(/(.{4})/g, "$1 ").trim() : `•••• •••• •••• ${card.last4}`}
                </p>
                {showDetails && (
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-6 w-6 text-white/50 hover:text-white"
                    onClick={() => onCopy(card.fullNumber, "Card number")}
                    data-testid={`button-copy-number-${card.id}`}
                  >
                    <Copy className="w-3 h-3" />
                  </Button>
                )}
              </div>
            </div>

            <div className="flex gap-6">
              <div>
                <p className="text-xs text-white/50 mb-1">Expiry</p>
                <p className="font-mono" data-testid={`text-card-expiry-${card.id}`}>{card.expiry}</p>
              </div>
              <div>
                <p className="text-xs text-white/50 mb-1">CVV</p>
                <div className="flex items-center gap-2">
                  <p className="font-mono" data-testid={`text-card-cvv-${card.id}`}>
                    {showDetails ? card.cvv : "•••"}
                  </p>
                  {showDetails && (
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-6 w-6 text-white/50 hover:text-white"
                      onClick={() => onCopy(card.cvv, "CVV")}
                      data-testid={`button-copy-cvv-${card.id}`}
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="font-medium" data-testid={`text-card-name-${card.id}`}>{card.name}</p>
          <p className="text-sm text-muted-foreground">${card.balance.toFixed(2)} {card.currency}</p>
        </div>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={onToggleDetails}
          data-testid={`button-toggle-card-${card.id}`}
        >
          {showDetails ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
          {showDetails ? "Hide" : "Show"}
        </Button>
      </div>
    </motion.div>
  );
}

export default function CardsPage() {
  const [cards, setCards] = useState<VirtualCard[]>([]);
  const [showDetails, setShowDetails] = useState<Record<string, boolean>>({});
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newCardName, setNewCardName] = useState("");
  const [newCardCurrency, setNewCardCurrency] = useState("USD");
  const { toast } = useToast();

  const generateCardNumber = () => {
    const prefix = "4532";
    let number = prefix;
    for (let i = 0; i < 12; i++) {
      number += Math.floor(Math.random() * 10);
    }
    return number;
  };

  const generateExpiry = () => {
    const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, "0");
    const year = String(new Date().getFullYear() + 3).slice(-2);
    return `${month}/${year}`;
  };

  const generateCVV = () => {
    return String(Math.floor(Math.random() * 900) + 100);
  };

  const handleCreateCard = () => {
    if (!newCardName.trim()) {
      toast({ title: "Please enter a card name", variant: "destructive" });
      return;
    }

    const fullNumber = generateCardNumber();
    const newCard: VirtualCard = {
      id: Date.now().toString(),
      name: newCardName,
      last4: fullNumber.slice(-4),
      fullNumber,
      expiry: generateExpiry(),
      cvv: generateCVV(),
      status: "active",
      balance: 0,
      currency: newCardCurrency,
    };

    setCards([...cards, newCard]);
    setNewCardName("");
    setCreateDialogOpen(false);
    toast({ title: "Card created successfully" });
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: `${label} copied to clipboard` });
  };

  const handleFreeze = (cardId: string) => {
    setCards(cards.map(card => 
      card.id === cardId 
        ? { ...card, status: card.status === "frozen" ? "active" : "frozen" }
        : card
    ));
    const card = cards.find(c => c.id === cardId);
    toast({ 
      title: card?.status === "frozen" ? "Card unfrozen" : "Card frozen" 
    });
  };

  const handleDelete = (cardId: string) => {
    setCards(cards.filter(card => card.id !== cardId));
    toast({ title: "Card deleted" });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold" data-testid="text-cards-title">Virtual Cards</h2>
          <p className="text-muted-foreground">Manage your virtual cards</p>
        </div>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#2D5A4A]" data-testid="button-create-card">
              <Plus className="w-4 h-4 mr-2" />
              Create Card
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Virtual Card</DialogTitle>
              <DialogDescription>
                Create a new virtual card for your transactions
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="cardName">Card Name</Label>
                <Input
                  id="cardName"
                  placeholder="e.g., Shopping, Subscriptions"
                  value={newCardName}
                  onChange={(e) => setNewCardName(e.target.value)}
                  data-testid="input-card-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currency">Currency</Label>
                <Select value={newCardCurrency} onValueChange={setNewCardCurrency}>
                  <SelectTrigger data-testid="select-currency">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="USD">USD - US Dollar</SelectItem>
                    <SelectItem value="EUR">EUR - Euro</SelectItem>
                    <SelectItem value="GBP">GBP - British Pound</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateDialogOpen(false)} data-testid="button-cancel-create">
                Cancel
              </Button>
              <Button className="bg-[#2D5A4A]" onClick={handleCreateCard} data-testid="button-confirm-create">
                Create Card
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {cards.length === 0 ? (
        <Card>
          <CardContent className="py-16">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-6">
                <CreditCard className="w-10 h-10 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2" data-testid="text-no-cards-title">No cards yet</h3>
              <p className="text-muted-foreground mb-6 max-w-sm">
                Create your first virtual card to start making secure, private payments
              </p>
              <Button className="bg-[#2D5A4A]" onClick={() => setCreateDialogOpen(true)} data-testid="button-create-first-card">
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Card
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {cards.map((card) => (
              <VirtualCardDisplay
                key={card.id}
                card={card}
                showDetails={showDetails[card.id] || false}
                onToggleDetails={() => setShowDetails({
                  ...showDetails,
                  [card.id]: !showDetails[card.id]
                })}
                onCopy={handleCopy}
                onFreeze={() => handleFreeze(card.id)}
                onDelete={() => handleDelete(card.id)}
              />
            ))}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-[1.586/1] rounded-xl border-2 border-dashed border-muted-foreground/30 flex items-center justify-center cursor-pointer hover:border-[#2D5A4A] hover:bg-[#2D5A4A]/5 transition-colors"
            onClick={() => setCreateDialogOpen(true)}
            data-testid="button-add-card-tile"
          >
            <div className="text-center">
              <Plus className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-muted-foreground">Add New Card</p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
