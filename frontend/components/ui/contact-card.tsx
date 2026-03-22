import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon, PlusIcon } from 'lucide-react';

type ContactInfoProps = React.ComponentProps<'a'> & {
	icon: LucideIcon;
	label: string;
	value: string;
	href?: string;
};

type ContactCardProps = React.ComponentProps<'div'> & {
	title?: string;
	description?: string;
	contactInfo?: ContactInfoProps[];
	formSectionClassName?: string;
};

export function ContactCard({
	title = 'Contact With Us',
	description = 'If you have any questions regarding our Services or need help, please fill out the form here. We do our best to respond within 1 business day.',
	contactInfo,
	className,
	formSectionClassName,
	children,
	...props
}: ContactCardProps) {
	return (
		<div
			className={cn(
				'bg-transparent border border-white/10 relative grid h-full w-full md:grid-cols-2 lg:grid-cols-3',
				className,
			)}
			{...props}
		>
			<PlusIcon className="absolute -top-3 -left-3 h-6 w-6 text-white/50" />
			<PlusIcon className="absolute -top-3 -right-3 h-6 w-6 text-white/50" />
			<PlusIcon className="absolute -bottom-3 -left-3 h-6 w-6 text-white/50" />
			<PlusIcon className="absolute -right-3 -bottom-3 h-6 w-6 text-white/50" />
			
      <div className="flex flex-col justify-between lg:col-span-2">
				<div className="relative h-full space-y-4 px-4 py-8 md:p-8">
					<h1 className="text-3xl font-bold md:text-4xl lg:text-5xl text-white">
						{title}
					</h1>
					<p className="text-white/60 max-w-xl text-sm md:text-base lg:text-lg">
						{description}
					</p>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8 mt-8">
						{contactInfo?.map((info, index) => (
							<ContactInfo key={index} {...info} />
						))}
					</div>
				</div>
			</div>
			
      <div
				className={cn(
					'bg-white/5 backdrop-blur-md flex h-full w-full items-center border-t border-white/10 p-5 md:col-span-1 md:border-t-0 md:border-l',
					formSectionClassName,
				)}
			>
				{children}
			</div>
		</div>
	);
}

function ContactInfo({
	icon: Icon,
	label,
	value,
	className,
	href,
	...props
}: ContactInfoProps) {
    const content = (
		<>
			<div className="bg-white/5 border border-white/10 rounded-lg p-3 shrink-0 group-hover:bg-white/10 transition-colors">
				<Icon className="h-5 w-5 text-white/80" />
			</div>
			<div className="flex-1 min-w-0">
				<p className="font-medium text-white/90 truncate">{label}</p>
				<p className="text-white/50 text-xs md:text-sm truncate pr-2">{value}</p>
			</div>
		</>
	);

	if (href) {
		return (
			<a href={href} target="_blank" rel="noopener noreferrer" className={cn('flex items-center gap-4 py-1 overflow-hidden group hover:opacity-80 transition-opacity cursor-pointer', className)} {...props as any}>
				{content}
			</a>
		);
	}

	return (
		<div className={cn('flex items-center gap-4 py-1 overflow-hidden group', className)} {...props as any}>
			{content}
		</div>
	);
}
