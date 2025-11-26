"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/components/ui/card";
import { Button } from "@/components/components/ui/button";
import { Badge } from "@/components/components/ui/badge";
import { Separator } from "@/components/components/ui/separator";
import {
  Plus,
  Minus,
  ShoppingCart,
  Coffee,
  Cake,
  Utensils,
  Search,
  X,
  Check,
  Printer,
  DollarSign,
  CreditCard,
  QrCode,
} from "lucide-react";
import { it } from "node:test";
import LoadingDots from "@/components/loading-dots";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: "makanan" | "minuman" | "dessert";
  description: string;
  image: string;
}

interface CartItem extends MenuItem {
  quantity: number;
}

type PaymentMethod = "cash" | "bank_transfer" | "qris";

interface PaymentData {
  method: PaymentMethod;
  amount: number;
  total: number;
  change: number;
}

interface Category {
  id: string;
  name: string;
  description?: string;
  image?: string;
  isActive: boolean;
}

// const menuItems: MenuItem[] = [
//   // Makanan
//   {
//     id: "1",
//     name: "Nasi Goreng",
//     price: 25000,
//     category: "makanan",
//     description: "Nasi goreng dengan telur, ayam, dan sayuran",
//     image: "/images/nasi-goreng.jpg",
//   },
//   {
//     id: "2",
//     name: "Mie Ayam",
//     price: 22000,
//     category: "makanan",
//     description: "Mie ayam dengan pangsit rebus dan goreng",
//     image: "/images/mie-ayam.jpg",
//   },
//   {
//     id: "3",
//     name: "Ayam Bakar",
//     price: 35000,
//     category: "makanan",
//     description: "Ayam bakar dengan sambal dan lalapan",
//     image: "/images/ayam-bakar.jpg",
//   },
//   {
//     id: "4",
//     name: "Soto Ayam",
//     price: 28000,
//     category: "makanan",
//     description: "Soto ayam dengan telur dan kerupuk",
//     image: "/images/soto-ayam.jpg",
//   },
//   {
//     id: "5",
//     name: "Gado-Gado",
//     price: 20000,
//     category: "makanan",
//     description: "Sayuran segar dengan bumbu kacang dan lontong",
//     image: "/images/gado-gado.jpg",
//   },
//   {
//     id: "6",
//     name: "Rendang",
//     price: 40000,
//     category: "makanan",
//     description: "Rendang daging sapi dengan nasi hangat",
//     image: "/images/rendang.jpg",
//   },

//   // Minuman
//   {
//     id: "7",
//     name: "Es Teh Manis",
//     price: 8000,
//     category: "minuman",
//     description: "Teh manis dingin",
//     image: "/images/es-teh-manis.jpg",
//   },
//   {
//     id: "8",
//     name: "Es Jeruk",
//     price: 10000,
//     category: "minuman",
//     description: "Jeruk segar dingin",
//     image: "/images/es-jeruk.jpg",
//   },
//   {
//     id: "9",
//     name: "Kopi Hitam",
//     price: 12000,
//     category: "minuman",
//     description: "Kopi hitam pilihan",
//     image: "/images/kopi-hitam.jpg",
//   },
//   {
//     id: "10",
//     name: "Cappuccino",
//     price: 18000,
//     category: "minuman",
//     description: "Kopi dengan susu foam",
//     image: "/images/cappuccino.jpg",
//   },
//   {
//     id: "11",
//     name: "Jus Alpukat",
//     price: 15000,
//     category: "minuman",
//     description: "Jus alpukat segar",
//     image: "/images/jus-alpukat.jpg",
//   },
//   {
//     id: "12",
//     name: "Jus Mangga",
//     price: 15000,
//     category: "minuman",
//     description: "Jus mangga manis",
//     image: "/images/jus-mangga.jpg",
//   },

//   // Dessert
//   {
//     id: "13",
//     name: "Es Krim",
//     price: 12000,
//     category: "dessert",
//     description: "Es krim vanilla/coklat/strawberry",
//     image: "/images/es-krim.jpg",
//   },
//   {
//     id: "14",
//     name: "Pisang Goreng",
//     price: 15000,
//     category: "dessert",
//     description: "Pisang goreng dengan madu",
//     image: "/images/pisang-goreng.jpg",
//   },
//   {
//     id: "15",
//     name: "Klepon",
//     price: 10000,
//     category: "dessert",
//     description: "Kue klepon tradisional",
//     image: "/images/klepon.jpg",
//   },
//   {
//     id: "16",
//     name: "Brownies",
//     price: 18000,
//     category: "dessert",
//     description: "Brownies coklat lembut",
//     image: "/images/brownies.jpg",
//   },
//   {
//     id: "17",
//     name: "Puding Coklat",
//     price: 12000,
//     category: "dessert",
//     description: "Puding coklat dengan vla",
//     image: "/images/puding-coklat.jpg",
//   },
//   {
//     id: "18",
//     name: "Lumpia",
//     price: 14000,
//     category: "dessert",
//     description: "Lumpia pisang dengan saus",
//     image: "/images/lumpia.jpg",
//   },
// ];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash");
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentData, setPaymentData] = useState<PaymentData | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    fetchMenuItems();
    fetchCategories();
  }, []);

  const fetchMenuItems = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/menu-items");
      if (response.ok) {
        const data = await response.json();
        setMenuItems(data);
      }
    } catch (error) {
      console.error("Gagal mengambil item menu:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/categories");
      if (response.ok) {
        const data = await response.json();
        setCategories(data);
      }
    } catch (error) {
      console.error("Gagal mengambil kategori:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = menuItems.filter((item) => {
    if (selectedCategory === "all") {
      return true;
    }

    const matchesCategory = item.category.id === selectedCategory;
    console.log(item.category, selectedCategory);
    const matchesSearch =
      searchQuery === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (item: MenuItem) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((cartItem) => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, change: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.id === id) {
            const newQuantity = item.quantity + change;
            return newQuantity > 0 ? { ...item, quantity: newQuantity } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  const getTotalWithTax = () => {
    return getTotalPrice() * 1.1;
  };

  const handlePayment = () => {
    const total = getTotalWithTax();
    const amount = parseFloat(paymentAmount) || 0;
    const change = amount - total;

    if (paymentMethod === "cash" && amount < total) {
      alert("Nominal pembayaran kurang!");
      return;
    }

    setPaymentData({
      method: paymentMethod,
      amount: amount,
      total: total,
      change: Math.max(0, change),
    });

    setShowPaymentModal(false);
    setShowSuccessModal(true);
  };

  const resetPayment = () => {
    setCart([]);
    setPaymentAmount("");
    setPaymentMethod("cash");
    setPaymentData(null);
    setShowSuccessModal(false);
  };

  const printReceipt = () => {
    const receiptContent = `
=================================
          RESTORAN POS
=================================
Tanggal: ${new Date().toLocaleString("id-ID")}

---------------------------------
Detail Pesanan:
---------------------------------
${cart
  .map(
    (item) =>
      `${item.name} x${item.quantity}
  ${formatPrice(item.price)} = ${formatPrice(item.price * item.quantity)}`
  )
  .join("\n")}
---------------------------------
Subtotal: ${formatPrice(getTotalPrice())}
Pajak (10%): ${formatPrice(getTotalPrice() * 0.1)}
Total: ${formatPrice(getTotalWithTax())}

Metode Pembayaran: ${
      paymentData?.method === "cash"
        ? "Cash"
        : paymentData?.method === "bank_transfer"
        ? "Bank Transfer"
        : "QRIS"
    }
${
  paymentData?.method === "cash"
    ? `Cash: ${formatPrice(paymentData.amount)}\nKembalian: ${formatPrice(
        paymentData.change
      )}`
    : `Dibayar: ${formatPrice(paymentData?.total || 0)}`
}
=================================
        TERIMA KASIH
=================================
    `;

    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`<pre>${receiptContent}</pre>`);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-orange-500 text-white p-4 shadow-lg">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-center">
            Sistem POS Restoran
          </h1>
          <p className="text-center text-orange-100 mt-1">
            Silakan pilih menu yang Anda inginkan
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4">
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Cari menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent bg-white"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex justify-center gap-2 mb-6">
          {categories.map((category) => {
            // const Icon = category.icon;
            return (
              <Button
                key={category.id}
                onClick={() => setSelectedCategory(category.id as any)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  selectedCategory === category.id
                    ? "bg-orange-500 text-white shadow-lg scale-105"
                    : "bg-white text-gray-700 hover:bg-orange-100 border border-gray-200"
                }`}
              >
                {/* <Icon className="w-5 h-5" /> */}
                {category.name}
              </Button>
            );
          })}
        </div>

        {loading && (
          <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[9999]">
            <div className="absolute bottom-6 right-6 flex flex-col items-center">
              <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-2 text-white text-sm">Loading...</p>
            </div>
          </div>
        )}

        {!loading && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Menu Items */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredItems.length > 0 ? (
                  filteredItems.map((item) => (
                    <Card
                      key={item.id}
                      className="hover:shadow-lg transition-shadow bg-white overflow-hidden"
                    >
                      <CardContent className="p-0">
                        <div className="relative h-48 w-full">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              // Fallback jika gambar tidak ditemukan
                              const target = e.target as HTMLImageElement;
                              target.src = `https://via.placeholder.com/400x300/f97316/ffffff?text=${encodeURIComponent(
                                item.name
                              )}`;
                            }}
                          />
                        </div>
                        <div className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-semibold text-lg text-gray-800">
                              {item.name}
                            </h3>
                            <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-200">
                              {formatPrice(item.price)}
                            </Badge>
                          </div>
                          <p className="text-gray-600 text-sm mb-3">
                            {item.description}
                          </p>
                          <Button
                            onClick={() => addToCart(item)}
                            className="w-full bg-orange-500 hover:bg-orange-600 text-white flex items-center gap-2"
                          >
                            <Plus className="w-4 h-4" />
                            Tambah ke Keranjang
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="col-span-2 text-center py-12">
                    <div className="text-gray-400 mb-2">
                      <Search className="w-12 h-12 mx-auto" />
                    </div>
                    <p className="text-gray-500 text-lg">
                      Tidak ada menu yang ditemukan
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      Coba kata kunci lain atau pilih kategori berbeda
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Cart */}
            <div className="lg:col-span-1">
              <Card className="sticky top-4 bg-white shadow-lg">
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-4">
                    <ShoppingCart className="w-5 h-5 text-orange-500" />
                    <h2 className="text-xl font-bold text-gray-800">
                      Keranjang
                    </h2>
                    {getTotalItems() > 0 && (
                      <Badge className="bg-orange-500 text-white ml-auto">
                        {getTotalItems()} item
                      </Badge>
                    )}
                  </div>

                  {cart.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <ShoppingCart className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                      <p>Keranjang kosong</p>
                      <p className="text-sm">
                        Silakan pilih menu terlebih dahulu
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="max-h-64 overflow-y-auto space-y-3 mb-4">
                        {cart.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
                          >
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-800">
                                {item.name}
                              </h4>
                              <p className="text-sm text-gray-600">
                                {formatPrice(item.price)}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateQuantity(item.id, -1)}
                                className="h-8 w-8 p-0 border-orange-200 hover:bg-orange-50"
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <span className="w-8 text-center font-medium">
                                {item.quantity}
                              </span>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateQuantity(item.id, 1)}
                                className="h-8 w-8 p-0 border-orange-200 hover:bg-orange-50"
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <Separator className="my-4" />

                      {/* Payment Section */}
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Subtotal:</span>
                          <span className="font-medium">
                            {formatPrice(getTotalPrice())}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Pajak (10%):</span>
                          <span className="font-medium">
                            {formatPrice(getTotalPrice() * 0.1)}
                          </span>
                        </div>
                        <Separator />
                        <div className="flex justify-between items-center text-lg font-bold">
                          <span>Total:</span>
                          <span className="text-orange-600">
                            {formatPrice(getTotalPrice() * 1.1)}
                          </span>
                        </div>

                        <Button
                          onClick={() => setShowPaymentModal(true)}
                          className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 font-medium text-lg"
                        >
                          Proses Pembayaran
                        </Button>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Pembayaran</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowPaymentModal(false)}
                className="h-8 w-8 p-0"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Total Tagihan:</span>
                  <span className="text-xl font-bold text-orange-600">
                    {formatPrice(getTotalWithTax())}
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Metode Pembayaran
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <Button
                    onClick={() => setPaymentMethod("cash")}
                    variant={paymentMethod === "cash" ? "default" : "outline"}
                    className={`flex flex-col items-center gap-1 h-16 ${
                      paymentMethod === "cash"
                        ? "bg-orange-500 hover:bg-orange-600"
                        : ""
                    }`}
                  >
                    <DollarSign className="w-5 h-5" />
                    <span className="text-xs">Cash</span>
                  </Button>
                  <Button
                    onClick={() => setPaymentMethod("bank_transfer")}
                    variant={
                      paymentMethod === "bank_transfer" ? "default" : "outline"
                    }
                    className={`flex flex-col items-center gap-1 h-16 ${
                      paymentMethod === "bank_transfer"
                        ? "bg-orange-500 hover:bg-orange-600"
                        : ""
                    }`}
                  >
                    <CreditCard className="w-5 h-5" />
                    <span className="text-xs">Transfer</span>
                  </Button>
                  <Button
                    onClick={() => setPaymentMethod("qris")}
                    variant={paymentMethod === "qris" ? "default" : "outline"}
                    className={`flex flex-col items-center gap-1 h-16 ${
                      paymentMethod === "qris"
                        ? "bg-orange-500 hover:bg-orange-600"
                        : ""
                    }`}
                  >
                    <QrCode className="w-5 h-5" />
                    <span className="text-xs">QRIS</span>
                  </Button>
                </div>
              </div>

              {paymentMethod === "cash" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nominal Pembayaran
                  </label>
                  <input
                    type="number"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    placeholder="Masukkan nominal pembayaran"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  {paymentAmount &&
                    parseFloat(paymentAmount) >= getTotalWithTax() && (
                      <div className="mt-2 text-sm text-green-600">
                        Kembalian:{" "}
                        {formatPrice(
                          parseFloat(paymentAmount) - getTotalWithTax()
                        )}
                      </div>
                    )}
                </div>
              )}

              {paymentMethod !== "cash" && (
                <div className="bg-blue-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-blue-800">
                    {paymentMethod === "bank_transfer"
                      ? "Silakan transfer ke rekening yang tersedia"
                      : "Silakan scan QR Code untuk pembayaran"}
                  </p>
                </div>
              )}

              <div className="flex gap-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1"
                >
                  Batal
                </Button>
                <Button
                  onClick={handlePayment}
                  className="flex-1 bg-orange-500 hover:bg-orange-600"
                  disabled={
                    paymentMethod === "cash" &&
                    (!paymentAmount ||
                      parseFloat(paymentAmount) < getTotalWithTax())
                  }
                >
                  Bayar
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && paymentData && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Sukses</h2>
              <p className="text-gray-600 mb-6">Pembayaran berhasil diproses</p>

              <div className="bg-gray-50 p-4 rounded-lg space-y-2 text-left mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Tagihan:</span>
                  <span className="font-medium">
                    {formatPrice(paymentData.total)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Metode:</span>
                  <span className="font-medium">
                    {paymentData.method === "cash"
                      ? "Cash"
                      : paymentData.method === "bank_transfer"
                      ? "Bank Transfer"
                      : "QRIS"}
                  </span>
                </div>
                {paymentData.method === "cash" && (
                  <>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Cash:</span>
                      <span className="font-medium">
                        {formatPrice(paymentData.amount)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Kembalian:</span>
                      <span className="font-medium text-green-600">
                        {formatPrice(paymentData.change)}
                      </span>
                    </div>
                  </>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={printReceipt}
                  variant="outline"
                  className="flex-1 flex items-center justify-center gap-2"
                >
                  <Printer className="w-4 h-4" />
                  Cetak Struk
                </Button>
                <Button
                  onClick={resetPayment}
                  className="flex-1 bg-orange-500 hover:bg-orange-600"
                >
                  Selesai
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-orange-500 text-white p-10 mt-10 text-center">
        This app made by ❤ By Farel
      </div>
    </div>
  );
}
