import { Block } from "./block";
import { CellValue, type Shape } from "@/game/types";

export class Shape7 extends Block {
	constructor() {
		const shape: Shape = [
			[CellValue.Empty, CellValue.Full, CellValue.Full],
			[CellValue.Full, CellValue.Full, CellValue.Full]
		];

		super(shape, "#00fd68");
	}
}
