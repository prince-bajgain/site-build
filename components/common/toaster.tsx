"use client"

import { Check, X } from "lucide-react"
import { ToastContainer } from "react-toastify"
import { toast } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"

type AppToastOptions = {
  title: string
  subtitle: string
}

export function showAppToast(p0: string, p1: string, { title, subtitle }: AppToastOptions) {
	toast.success(
		<div className="app-toast-content">
			<p className="app-toast-title">{title}</p>
			<p className="app-toast-subtitle">{subtitle}</p>
		</div>,
		{
			position: "top-right",
			autoClose: 4000,
			hideProgressBar: false,
			closeOnClick: true,
			pauseOnHover: true,
			draggable: true,
			progress: undefined,
			icon: (
				<span className="app-toast-icon" aria-hidden>
					<Check size={18} strokeWidth={3} />
				</span>
			),
			closeButton: ({ closeToast }) => (
				<button type="button" className="app-toast-close" onClick={closeToast} aria-label="Close notification">
					<X size={22} strokeWidth={3} />
				</button>
			),
			className: "app-toast",
			progressClassName: "app-toast-progress",
			style: {
				background: "#039855",
				color: "#ffffff",
				width: "min(360px, calc(100vw - 1rem))",
				maxWidth: "min(360px, calc(100vw - 1rem))",
				minHeight: "68px",
				padding: "10px 40px 10px 12px",
				borderRadius: "10px",
			},
		}
	)
}

export function showCheckInSuccessToast() {
	showAppToast({
		title: "Checked In",
		subtitle: "Guest Checked In Successfully",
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
