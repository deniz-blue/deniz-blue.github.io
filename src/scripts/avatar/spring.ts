export type Spring = { position: number; velocity: number };

export const RESTING: Spring = { position: 0, velocity: 0 };

export const stepSpring = (spring: Spring, target: number, stiffness: number, damping: number): Spring => {
	const velocity = spring.velocity * (1 - damping) + (target - spring.position) * stiffness;
	return { position: spring.position + velocity, velocity };
};

export const pushSpring = (spring: Spring, amount: number): Spring => ({ ...spring, velocity: spring.velocity + amount });
