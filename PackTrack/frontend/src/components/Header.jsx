import {
  SignInButton,
  SignUpButton,
  UserButton,
  useUser,
} from "@clerk/clerk-react";
import { useItemsStore } from "../stores/itemsStore";
import Counter from "./Counter";
import Logo from "./Logo";

export default function Header() {
  const items = useItemsStore((state) => state.items);
  const { isSignedIn } = useUser ? useUser() : { isSignedIn: false };

  return (
    <header>
      <div className="header-left">
        <Logo />
        <Counter
          numberOfItemsPacked={items.filter((item) => item.packed).length}
          totalNumberOfItems={items.length}
        />
      </div>
      <div className="auth-buttons">
        {isSignedIn ? (
          <UserButton />
        ) : (
          <>
            <SignInButton mode="redirect" oauthFlow="popup" signUpForceRedirectUrl={"/"} />
            <SignUpButton mode="redirect" oauthFlow="popup" signInForceRedirectUrl={"/"} />
          </>
        )}
      </div>
    </header>
  );
}
