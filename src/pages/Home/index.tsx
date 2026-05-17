import { Logo } from "../../components/Logo";

export function Home() {
	return (
		<div className="w-full h-screen">
			<div className="flex flex-col gap-3 h-full w-full items-center justify-center">
				<Logo />
				<div className="text-sm md:text-base">
					Paradane is under construction!
				</div>
			</div>
		</div>
	);
}
