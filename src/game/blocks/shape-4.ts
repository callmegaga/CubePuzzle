import { Block } from "./block";
import { CellValue, type Shape } from "@/game/types";

export class Shape4 extends Block {
	constructor() {
		const shape: Shape = [
			[CellValue.Full, CellValue.Full, CellValue.Full, CellValue.Full],
			[CellValue.Empty, CellValue.Empty, CellValue.Empty, CellValue.Full]
		];

		super(shape, "#fc97fc");
	}
}
