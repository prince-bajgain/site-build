"use client"

import { Check, X } from "lucide-react"
import { ToastContainer } from "react-toastify"
import { toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

type AppToastOptions = {
  title: string
  subtitle: string
  type?: "success" | "error";
}

export function showAppToast({
  title,
  subtitle,
  type = "success",
}: AppToastOptions) {
  const bgColor =
    type === "error" ? "#DC2626" : "#039855";

  const icon =
    type === "error" ? (
      <span className="app-toast-icon" aria-hidden>
        <X size={18} strokeWidth={3} />
      </span>
    ) : (
      <span className="app-toast-icon" aria-hidden>
        <Check size={18} strokeWidth={3} />
      </span>
    );

  toast(
    <div className="app-toast-content">
      <p className="app-toast-title">{title}</p>
      <p className="app-toast-subtitle">{subtitle}</p>
    </div>,
    {
      icon,
      className: "app-toast",
      progressClassName: "app-toast-progress",
      style: {
        background: bgColor,
        color: "#fff",
        width: "min(360px, calc(100vw - 1rem))",
        maxWidth: "min(360px, calc(100vw - 1rem))",
        minHeight: "68px",
        padding: "10px 40px 10px 12px",
        borderRadius: "10px",
      },
    }
  );
}

export function showCheckInSuccessToast() {
  toast
	showAppToast({
		title: "Checked In",
		subtitle: "Guest Checked In Successfully",
		type: "success"
	})
}

export function AppToaster() {
	return (
		<ToastContainer
			position="top-right"
			autoClose={4000}
			hideProgressBar={false}
			newestOnTop
			closeOnClick
			pauseOnFocusLoss
			draggable
			pauseOnHover
			theme="light"
		/>
	)
}
