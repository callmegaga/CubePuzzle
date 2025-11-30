import { Block } from "./block";
import { CellValue, type Shape } from "@/game/types";

export class Shape5 extends Block {
	constructor() {
		const shape: Shape = [[CellValue.Full, CellValue.Full, CellValue.Full, CellValue.Full]];

		super(shape, "#00a1e6");
	}
}
