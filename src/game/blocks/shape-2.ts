import { Block } from "./block";
import { CellValue, type Shape } from "@/game/types";

export class Shape2 extends Block {
	constructor() {
		const shape: Shape = [
			[CellValue.Full, CellValue.Full, CellValue.Full],
			[CellValue.Full, CellValue.Full, CellValue.Full],
			[CellValue.Full, CellValue.Full, CellValue.Full],
			[CellValue.Full, CellValue.Full, CellValue.Empty],
		];

		super(shape, "#caca00");
	}
}
