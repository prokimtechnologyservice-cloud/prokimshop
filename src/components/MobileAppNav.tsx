import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Home, PackageCheck, Search, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CartSheet } from "@/components/CartSheet";

export function MobileAppNav() {
  const { pathname } = useLocation();
  const [cartOpen, setCartOpen] = useState(false);

  if (pathname.startsWith("/admin") || pathname.startsWith("/store") || pathname.startsWith("/api")) {
    return null;
  }

  const homeActive = pathname === "/" || pathname.startsWith("/category/") || pathname.startsWith("/product/");

  return (
    <>
      <div aria-hidden="true" className="h-[calc(4.5rem+env(safe-area-inset-bottom))] sm:hidden" />
      <nav
        aria-label="เมนูหลัก"
        className="mobile-app-nav fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md sm:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-4 px-2 pt-1">
          <Button
            asChild
            variant="ghost"
            className={`h-14 min-w-0 flex-col gap-1 rounded-none px-1 text-[10px] ${homeActive ? "text-primary" : "text-muted-foreground"}`}
          >
            <Link to="/" aria-current={homeActive ? "page" : undefined}>
              <Home className="h-5 w-5" />
              <span>หน้าหลัก</span>
            </Link>
          </Button>
          <Button
            asChild
            variant="ghost"
            className={`h-14 min-w-0 flex-col gap-1 rounded-none px-1 text-[10px] ${pathname === "/search" ? "text-primary" : "text-muted-foreground"}`}
          >
            <Link to="/search" aria-current={pathname === "/search" ? "page" : undefined}>
              <Search className="h-5 w-5" />
              <span>ค้นหา</span>
            </Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            aria-label="เปิดตะกร้าสินค้า"
            onClick={() => setCartOpen(true)}
            className="h-14 min-w-0 flex-col gap-1 rounded-none px-1 text-[10px] text-muted-foreground"
          >
            <ShoppingBag className="h-5 w-5" />
            <span>ตะกร้า</span>
          </Button>
          <Button
            asChild
            variant="ghost"
            className={`h-14 min-w-0 flex-col gap-1 rounded-none px-1 text-[10px] ${pathname === "/orders" ? "text-primary" : "text-muted-foreground"}`}
          >
            <Link to="/orders" aria-current={pathname === "/orders" ? "page" : undefined}>
              <PackageCheck className="h-5 w-5" />
              <span>ติดตาม</span>
            </Link>
          </Button>
        </div>
      </nav>
      <CartSheet open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
}