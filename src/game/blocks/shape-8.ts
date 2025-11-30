import { Block } from "./block";
import { CellValue, type Shape } from "@/game/types";

export class Shape8 extends Block {
	constructor() {
		const shape: Shape = [
			[CellValue.Full, CellValue.Full, CellValue.Full, CellValue.Empty],
			[CellValue.Full, CellValue.Full, CellValue.Full, CellValue.Full]
		];

		super(shape, "#f0f000");
	}
}
