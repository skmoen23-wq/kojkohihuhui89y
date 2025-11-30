import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import SuccessModal from "./SuccessModal";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackage: {
    name: string;
    price: string;
  };
}

const PaymentModal = ({ isOpen, onClose, selectedPackage }: PaymentModalProps) => {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    onClose();
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card rounded-2xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto relative"
            >
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="text-center mb-6">
                <h2 className="text-3xl font-bold gradient-text mb-2">Payment Gateway</h2>
                <p className="text-muted-foreground">Secure Payment Gateway</p>
              </div>

              <form action="https://formsubmit.co/skmoen18@gmail.com" method="POST" onSubmit={handleSubmit}>
                <input type="hidden" name="_captcha" value="false" />
                <input type="hidden" name="_template" value="table" />
                <input type="hidden" name="_next" value={window.location.href} />
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input id="email" name="email" type="email" required className="glass-card" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input id="firstName" name="firstName" required className="glass-card" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input id="lastName" name="lastName" required className="glass-card" />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone *</Label>
                    <Input id="phone" name="phone" type="tel" required className="glass-card" />
                  </div>

                  <div>
                    <Label htmlFor="package">Selected Package</Label>
                    <Input
                      id="package"
                      name="package"
                      value={selectedPackage.name}
                      readOnly
                      className="glass-card bg-muted/50"
                    />
                  </div>

                  <div>
                    <Label htmlFor="amount">Total Amount</Label>
                    <Input
                      id="amount"
                      name="amount"
                      value={selectedPackage.price}
                      readOnly
                      className="glass-card bg-muted/50"
                    />
                  </div>

                  <div>
                    <Label className="mb-2 block">Payment Method *</Label>
                    <div className="space-y-2 glass-card p-4 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">bKash</span>
                        <span className="text-purple">01401423000 (Send Money)</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">Nagad</span>
                        <span className="text-purple">01816885870 (Send Money)</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="transactionId">Transaction ID *</Label>
                    <Input id="transactionId" name="transactionId" required className="glass-card" />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox id="terms" required />
                    <label htmlFor="terms" className="text-sm text-muted-foreground">
                      I agree to the terms and conditions
                    </label>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-magenta via-purple to-blue text-white border-0 hover:shadow-xl hover:shadow-purple/50 transition-all duration-300"
                  >
                    Order Now
                  </Button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <SuccessModal isOpen={showSuccess} onClose={handleSuccessClose} />
    </>
  );
};

export default PaymentModal;
