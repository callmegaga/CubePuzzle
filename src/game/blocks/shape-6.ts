import { Block } from "./block";
import { CellValue, type Shape } from "@/game/types";

export class Shape6 extends Block {
	constructor() {
		const shape: Shape = [[CellValue.Full]];

		super(shape, "#00a1e6");
	}
}
