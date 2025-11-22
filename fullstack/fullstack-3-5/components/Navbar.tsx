import Link from "next/link";
import SignOut from "./SignOut";

export default function Navbar() {
  return (
    <nav>
      <div className="flex justify-between">
        <div>
          <Link href={"/"}>
            <h3 className="bg-amber-400">Todo-List</h3>
          </Link>
        </div>
        <div>
          <SignOut />
        </div>
      </div>
    </nav>
  );
}
