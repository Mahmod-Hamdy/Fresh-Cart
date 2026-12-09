"use client";
import { useContext, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Banknote,
  Building2,
  CircleCheck,
  CreditCard,
  House,
  Info,
  MapPin,
  Phone,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import HeaderOfCheckOut from "@/components/checkout/header of checkout/HeaderOfCheckOut";
import { UserCartInterface } from "@/types/cart/userCart.type";
import { getUserCart } from "@/actions/cart/getUserCart.actions";
import MyOrderSummary from "@/components/cart/order summary/MyOrderSummary";
import { checkoutSchema, CheckoutSchemaType } from "@/lib/Schemas/Checkout Schema/checkout.schema";
import Loading from "../loading";
import { onlinePaymentMethod } from "@/actions/checkout/CheckoutPayment.actions";
import { cashOnDeliveryPaymentMethod } from "@/actions/checkout/cashOnDeliverPayment.actions";
import { toast } from "sonner";
import { redirect } from "next/navigation";
import { CartContext } from "@/context/CartContext";

const paymentOptions = [
  {
    value: "cash",
    title: "Cash on Delivery",
    description: "Pay when your order arrives at your doorstep",
    icon: Banknote,
    activeIcon: "from-emerald-500 to-green-600",
    activeBg: "from-emerald-50 to-green-50",
    showCardBrands: false,
  },
  {
    value: "online",
    title: "Pay Online",
    description: "Secure payment with Credit/Debit Card via Stripe",
    icon: CreditCard,
    activeIcon: "from-emerald-500 to-blue-500",
    activeBg: "from-emerald-50 to-sky-50",
    showCardBrands: true,
  },
] as const;

const cardHeaderClasses =
  "bg-linear-to-r from-green-600 to-green-700 px-4 py-4 text-primary-foreground sm:px-6 sm:py-5";

const fieldIconClasses =
  "pointer-events-none absolute left-3 flex size-8 items-center justify-center rounded-lg bg-muted text-muted-foreground";

// Overrides the default Input look: boxed border, rounded-xl and room for the left icon.
const fieldControlClasses =
  "rounded-xl border-2 border-border bg-background pl-14 focus-visible:border-green-600 focus-visible:ring-green-600/20";



export default function CheckoutPage() {
  const [allCartData, setAllCartData] = useState<UserCartInterface | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "online">("cash");
  const{getNumOfCartItems}=useContext(CartContext)!
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<CheckoutSchemaType>({
    mode: "all",
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      city: "",
      details: "",
      phone: "",
    },
  });

  // Runs only when the form is valid (otherwise the field errors show instead).
  async function handleCheckout(values: CheckoutSchemaType) {
    console.log(values, paymentMethod);
    if(paymentMethod==="online"){
      const response = await onlinePaymentMethod(allCartData?.cartId as string , values)
      console.log(response)
      window.location.href! = response.session.url
    }else{
      const response = await cashOnDeliveryPaymentMethod(allCartData?.cartId as string , values)
      console.log(response)
      if(response.status==="success"){
        toast.success(response.message)
        getNumOfCartItems()
        redirect("/allorders")
      }
    }
  }

  useEffect(() => {
    async function getCart() {
      try {
        const response: UserCartInterface = await getUserCart();
        console.log(response, "CART");
        setAllCartData(response);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    }

    getCart();
  }, []);

  if (isLoading) {
    return (
    <><Loading/></>
    );
  }


  return (
    <div className="container mx-auto my-6 px-3 sm:px-4">
      <HeaderOfCheckOut/>
      <form onSubmit={handleSubmit(handleCheckout)} className="grid grid-cols-12 gap-4 sm:gap-6">
        {/* Shipping + payment */}
        <div className="col-span-12 space-y-6 lg:col-span-8">
          {/* Shipping address */}
          <Card className="gap-0 overflow-hidden rounded-2xl py-0 shadow-sm">
            <div className={cardHeaderClasses}>
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <House className="size-5" />
                Shipping Address
              </h2>
              <p className="mt-1 text-sm opacity-90">Where should we deliver your order?</p>
            </div>

            <CardContent className="space-y-5 p-4 sm:p-6">
              <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-100">
                  <Info className="size-4 fill-blue-600 text-white" />
                </span>
                <div>
                  <p className="text-sm font-medium text-blue-800">Delivery Information</p>
                  <p className="text-xs text-blue-600">
                    Please ensure your address is accurate for smooth delivery
                  </p>
                </div>
              </div>

              <Controller
                name="city"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name} className="gap-1">
                      City <span className="text-destructive">*</span>
                    </FieldLabel>
                    <div className="relative">
                      <span aria-hidden className={cn(fieldIconClasses, "top-1/2 -translate-y-1/2")}>
                        <Building2 className="size-4" />
                      </span>
                      <Input
                        {...field}
                        id={field.name}
                        aria-invalid={fieldState.invalid}
                        autoComplete="address-level2"
                        placeholder="e.g. Cairo, Alexandria, Giza"
                        className={cn("h-14", fieldControlClasses)}
                      />
                    </div>
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                name="details"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name} className="gap-1">
                      Street Address <span className="text-destructive">*</span>
                    </FieldLabel>
                    <div className="relative">
                      <span aria-hidden className={cn(fieldIconClasses, "top-3")}>
                        <MapPin className="size-4" />
                      </span>
                      <textarea
                        {...field}
                        id={field.name}
                        aria-invalid={fieldState.invalid}
                        rows={3}
                        autoComplete="street-address"
                        placeholder="Street name, building number, floor, apartment..."
                        className={cn(
                          "w-full min-w-0 resize-none py-3.5 pr-3 text-base outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:ring-3 md:text-sm",
                          "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
                          fieldControlClasses
                        )}
                      />
                    </div>
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />

              <Controller
                name="phone"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor={field.name} className="gap-1">
                      Phone Number <span className="text-destructive">*</span>
                    </FieldLabel>
                    <div className="relative">
                      <span aria-hidden className={cn(fieldIconClasses, "top-1/2 -translate-y-1/2")}>
                        <Phone className="size-4" />
                      </span>
                      <Input
                        {...field}
                        id={field.name}
                        aria-invalid={fieldState.invalid}
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        maxLength={11}
                        placeholder="01xxxxxxxxx"
                        className={cn("h-14 sm:pr-40", fieldControlClasses)}
                      />
                      <span className="pointer-events-none absolute top-1/2 right-4 hidden -translate-y-1/2 text-xs text-muted-foreground sm:block">
                        Egyptian numbers only
                      </span>
                    </div>
                    {/* On small screens the hint sits below the input so it doesn't cover the number. */}
                    <FieldDescription className="text-xs sm:hidden">Egyptian numbers only</FieldDescription>
                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                  </Field>
                )}
              />
            </CardContent>
          </Card>

          {/* Payment method */}
          <Card className="gap-0 overflow-hidden rounded-2xl py-0 shadow-sm">
            <div className={cardHeaderClasses}>
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <Wallet className="size-5" />
                Payment Method
              </h2>
              <p className="mt-1 text-sm opacity-90">Choose how you&apos;d like to pay</p>
            </div>

            <CardContent className="space-y-4 p-4 sm:p-6">
              <fieldset className="space-y-4">
                <legend className="sr-only">Payment method</legend>

                {paymentOptions.map((option) => {
                  const isSelected = option.value === paymentMethod;
                  const Icon = option.icon;

                  return (
                    <label
                      key={option.value}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-xl border-2 p-3 sm:gap-4 sm:p-4 transition-colors has-focus-visible:ring-3 has-focus-visible:ring-green-600/30",
                        isSelected
                          ? cn("border-green-600 bg-linear-to-r shadow-sm", option.activeBg)
                          : "border-border hover:border-green-600/40 hover:bg-muted/40"
                      )}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={option.value}
                        checked={isSelected}
                        onChange={() => setPaymentMethod(option.value)}
                        className="sr-only"
                      />

                      <span
                        className={cn(
                          "flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors sm:size-14",
                          isSelected
                            ? cn("bg-linear-to-br text-white shadow-md", option.activeIcon)
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        <Icon className="size-5 sm:size-6" />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className={cn("block text-sm font-semibold sm:text-base", isSelected && "text-green-700")}>
                          {option.title}
                        </span>
                        <span className="block text-xs text-muted-foreground sm:text-sm">{option.description}</span>

                        {option.showCardBrands && (
                          <span aria-hidden className="mt-2 flex items-center gap-1.5">
                            <span className="flex h-4 items-center rounded-sm bg-blue-800 px-1 text-[8px] font-black text-white italic">
                              VISA
                            </span>
                            <span className="flex h-4 items-center rounded-sm bg-slate-800 px-1">
                              <span className="size-2.5 rounded-full bg-red-500" />
                              <span className="-ml-1 size-2.5 rounded-full bg-amber-400/90" />
                            </span>
                            <span className="flex h-4 items-center rounded-sm bg-sky-600 px-1 text-[7px] font-bold text-white">
                              AMEX
                            </span>
                          </span>
                        )}
                      </span>

                      {isSelected ? (
                        <CircleCheck className="size-7 shrink-0 fill-green-600 text-white" />
                      ) : (
                        <span className="size-6 shrink-0 rounded-full border-2 border-border" />
                      )}
                    </label>
                  );
                })}
              </fieldset>

              <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50 p-4">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                  <ShieldCheck className="size-5 text-primary" />
                </span>
                <div>
                  <p className="text-sm font-medium">Secure &amp; Encrypted</p>
                  <p className="text-xs text-primary">
                    Your payment info is protected with 256-bit SSL encryption
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order summary */}
        <MyOrderSummary
          allCartData={allCartData}
          isCheckOut
          isSubmitting={isSubmitting}
          className="col-span-12 lg:col-span-4"
        />
      </form>
    </div>
  );
}
