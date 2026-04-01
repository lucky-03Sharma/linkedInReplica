"use client";
import { useSelector } from "react-redux";
import UserLayout from "@/layouts/UserLayout";
import { useState } from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./style.module.css";

function LoginComponent() {
  const authState = useSelector((state) => state.auth);

  const router = useRouter();

  const [userLogInMethod, setUserLogInMethod] = useState(false);

  useEffect(() => {
    if (authState.loggedIn) {
      router.push("/dashboard");
    }
  }, [authState, router]);

  return (
    <UserLayout>
      <div className={styles.container}>
        
        <div className={styles.cardContainer}>
          
          <div className={styles.cardContainer__left}>
            <p className={styles.cardleft__heading}>
              {userLogInMethod ? "Sign In" : "Sign up"}
            </p>

            <div className={styles.inputContainers}>
              
              <div className={styles.inputRow}>
                <input
                  className={styles.inputField}
                  type="text"
                  placeholder="Username"
                />
                <input
                  className={styles.inputField}
                  type="text"
                  placeholder="Name"
                />
              </div>

              <input
                className={styles.inputField}
                type="text"
                placeholder="Email"
              />

              <input
                className={styles.inputField}
                type="text"
                placeholder="Password"
              />

              <div className={styles.buttonWithOutline}>
                <p>{userLogInMethod ? "Sign In" : "Sign up"}</p>
              </div>

            </div>
          </div>

          <div className={styles.cardContainer__right}>
          </div>

        </div>

      </div>
    </UserLayout>
  );
}

export default LoginComponent;