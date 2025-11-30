import type { Block } from "@/game/blocks/block";
import { Shape1 } from "@/game/blocks/shape-1";
import { Shape2 } from "@/game/blocks/shape-2";
import { Shape3 } from "@/game/blocks/shape-3";
import { Shape4 } from "@/game/blocks/shape-4";
import { Shape5 } from "@/game/blocks/shape-5";
import { Shape6 } from "@/game/blocks/shape-6";
import { Shape7 } from "@/game/blocks/shape-7";
import { Shape8 } from "@/game/blocks/shape-8";

function sample450() {
	const sample: Block[] = [];
	let shape = new Shape7();
	shape.rotate();
	shape.rotate();
	shape.rotate();
	shape.flip();
	shape.setPosition([0, 0]);
	sample.push(shape);

	shape = new Shape3();
	shape.setPosition([1, 0]);
	sample.push(shape);
	return {
		blocks: sample,
		score: 450
	};
}

function sample675() {
	const sample: Block[] = [];
	let shape = new Shape3();
	shape.rotate();
	shape.rotate();
	shape.setPosition([0, 0]);
	sample.push(shape);

	shape = new Shape6();
	shape.setPosition([1, 1]);
	sample.push(shape);

	shape = new Shape3();
	shape.setPosition([1, 0]);
	sample.push(shape);

	return {
		blocks: sample,
		score: 1600
	};
}

function sample800() {
	const sample: Block[] = [];
	let shape = new Shape2();
	shape.setPosition([0, 0]);
	sample.push(shape);

	shape = new Shape4();
	shape.rotate();
	shape.setPosition([2, 0]);
	sample.push(shape);

	return {
		blocks: sample,
		score: 800
	};
}

function sample6000_1() {
	const sample: Block[] = [];
	let shape = new Shape5();
	shape.rotate();
	shape.setPosition([0, 0]);
	sample.push(shape);

	shape = new Shape2();
	shape.setPosition([1, 0]);
	sample.push(shape);

	shape = new Shape4();
	shape.rotate();
	shape.setPosition([2, 0]);
	sample.push(shape);

	return {
		blocks: sample,
		score: 6000
	};
}

function sample6000_2() {
	const sample: Block[] = [];
	let shape = new Shape2();
	shape.setPosition([0, 0]);
	sample.push(shape);

	shape = new Shape3();
	shape.setPosition([1, 1]);
	sample.push(shape);

	shape = new Shape4();
	shape.rotate();
	shape.rotate();
	shape.rotate();
	shape.flip();
	shape.setPosition([2, 0]);
	sample.push(shape);

	return {
		blocks: sample,
		score: 6000
	};
}

function sample12500() {
	const sample: Block[] = [];
	let shape = new Shape2();
	shape.setPosition([0, 0]);
	sample.push(shape);

	shape = new Shape1();
	shape.setPosition([2, 0]);
	sample.push(shape);

	shape = new Shape4();
	shape.setPosition([1, 3]);
	sample.push(shape);

	shape = new Shape5();
	shape.setPosition([0, 4]);
	sample.push(shape);

	return {
		blocks: sample,
		score: 12500
	};
}

function sample62500() {
	const sample: Block[] = [];
	let shape = new Shape2();
	shape.rotate();
	shape.setPosition([0, 0]);
	sample.push(shape);

	shape = new Shape4();
	shape.rotate();
	shape.setPosition([3, 0]);
	sample.push(shape);

	shape = new Shape7();
	shape.rotate();
	shape.setPosition([0, 2]);
	sample.push(shape);

	shape = new Shape3();
	shape.rotate();
	shape.setPosition([2, 3]);
	sample.push(shape);

	return {
		blocks: sample,
		score: 62500
	};
}

function sample78125_1() {
	const sample: Block[] = [];
	let shape = new Shape4();
	shape.setPosition([0, 0]);
	sample.push(shape);

	shape = new Shape5();
	shape.rotate();
	shape.setPosition([4, 0]);
	sample.push(shape);

	shape = new Shape2();
	shape.setPosition([0, 1]);
	sample.push(shape);

	shape = new Shape3();
	shape.setPosition([2, 2])
	sample.push(shape);

	shape = new Shape6();
	shape.setPosition([4, 4]);
	sample.push(shape);
	return {
		blocks: sample,
		score: 78125
	};
}

function sample78125_2() {
	const sample: Block[] = [];
	let shape = new Shape2();
	shape.setPosition([0, 0]);
	sample.push(shape);

	shape = new Shape7();
	shape.rotate();
	shape.setPosition([3, 0]);
	sample.push(shape);

	shape = new Shape6();
	shape.setPosition([4, 0]);
	sample.push(shape);

	shape = new Shape3();
	shape.rotate();
	shape.rotate();
	shape.rotate();
	shape.setPosition([2, 3]);
	sample.push(shape);

	shape = new Shape5();
	shape.rotate();
	shape.rotate();
	shape.setPosition([0, 4]);
	sample.push(shape);

	return {
		blocks: sample,
		score: 78125
	};
}

function sample3375000() {
	const sample: Block[] = [];
	let shape = new Shape2();
	shape.rotate();
	shape.setPosition([0, 0]);
	sample.push(shape);

	shape = new Shape8();
	shape.rotate();
	shape.setPosition([4, 0]);
	sample.push(shape);

	shape = new Shape4();
	shape.rotate();
	shape.flip();
	shape.setPosition([0, 2]);
	sample.push(shape);

	shape = new Shape7();
	shape.rotate();
	shape.rotate();
	shape.setPosition([1, 3]);
	sample.push(shape);

	shape = new Shape3();
	shape.rotate();
	shape.flip();
	shape.setPosition([3, 3]);
	sample.push(shape);

	shape = new Shape5();
	shape.rotate();
	shape.rotate();
	shape.setPosition([2, 5]);
	sample.push(shape);
	return {
		blocks: sample,
		score: 3375000
	};
}

export function getSampleBlocks() {
	return [sample450(), sample675(), sample800(), sample6000_1(), sample6000_2(), sample12500(), sample62500(), sample78125_1(), sample78125_2(), sample3375000()];
}
