'use strict';

// testBlackHoleNumbers
function toDigits(n) {
	const nd = 4;
	const arr = [];
	for (let i = 0; i < nd; ++i) {
		arr.push(n % 10);
		n = Math.floor(n / 10);
	}
	return arr;
}

function fromDigits(arr) {
	let ret = 0;
	for (const d of arr) {
		ret *= 10;
		ret += d;
	}
	return ret;
}

function sortNumber(n) {
	const arr = toDigits(n);
	arr.sort((a, b) => a - b);
	const ret = fromDigits(arr);
	return ret;
}

function stepNumber(n) {
	const arr = toDigits(n);
	arr.sort((a, b) => a - b);
	const small = fromDigits(arr);
	arr.reverse();
	const big = fromDigits(arr);
	return big - small;
}

//let maxIters = 0;
function stepNumberIter(n) {
	const origN = n;
	const iter = 10;
	//console.log("num = " + n);
	for (let i = 0; i < iter; ++i) {
		const next = stepNumber(n);
		if (next == n) {
			++i;
			break;
		}
		n = next;
	}
	return n;
}

function testBlackHoleNumbers() {
	console.log("-------------- black hole numbers ----------------");
	for (let n = 0; n < 10000; ++n) {
		const sn = stepNumberIter(n);
		if (sn != 6174) {
			console.log("num = " + n.toString().padStart(4) + ", step iter num = " + sn);
		}
	}
}
// end testBlackHoleNumbers

// simultaneous equations 
	function testSimultaneousEquations() {
		console.log("test simultaneous equations");
		const mat = [1, 3, 2, 4];
		const vecIn = [5, 6];
		console.log("in = " + vecIn);

		const vecOut = vec2.create();
		vec2.transformMat2(vecOut, vecIn, mat);
		console.log("out = " + vecOut);

		const matInv = mat2.create();
		mat2.invert(matInv, mat);

		const vecIn2 = vec2.create();
		vec2.transformMat2(vecIn2, vecOut, matInv);
		console.log("in2 = " + vecIn2);
	}
// end simultaneous equations 

function testMagicBag3x() {
	function padPrint(i) {
		return i.toString().padStart(4);
	}
	function checkfit(i) {
		if (fun[i] >= 0) {
			if (i + 2 > maxCoins) { // not enough room for a fit
				return;
			}
			if (fun[i + 1] >= 0) { // needs an undefined fun
				return;
			}

			let end = false;
			let j;
			for (j = i + 1; j <= maxCoins; ++j) {
				if (fun[j] >= 0) {
					end = true;
					break;
				}
			}
			if (end) {
				//console.log("checkfit possible = " + i + " " + j);
				if (fun[i] - i == fun[j] - j) {
					//console.log("good tight fit!!");
					const meth = i.toString() + " " + j.toString();
					for (let k = i + 1; k <= j - 1; ++k) {
						fun[k] = fun[i] + k - i;
						method[k] = meth;
						changed = true;
					}
				}
			}
		}
	}
	console.log("test magic bag 3x");
	const maxCoins = 100;
	const fun = Array(maxCoins + 1).fill(-1); // not set yet
	const method = Array(maxCoins + 1).fill("."); // not set yet

	// run through all number of coins and apply rules to figure out function
	let changed = true;
	while(changed) {
		changed = false;
		for (let i = 0; i <= maxCoins; ++i) {
			const out = 3 * i;
			if(fun[i] >= 0) {
				// rule 3: if fun defined, make new entry from intermediate result to output
				const imm = fun[i];
				if (imm > maxCoins || imm < 0) {
					//console.log("out of range, i =  " + i + " imm = " + imm);
					continue; // out of range
				}
				if (fun[imm] >= 0) {
					continue; // already have a function
				}
				//console.log("check " + imm + " " + out);
				fun[imm] = out;
				method[imm] = "fun";
				changed = true;
				continue;
				}
			// rule 1: if in == out, set fun to in
			if (i == out) {
				fun[i] = i;
				method[i] = "000";
				changed = true;
				continue;
			}
			// rule 2: if in + 2 == out, set fun to in + 1
			if (i + 2 == out) {
				fun[i] = i + 1;
				method[i] = "123";
				changed = true;
				continue;
			}
			// rule 4: check a range of values to see if it excatly fits
		}
		for (let i = 0; i <= maxCoins; ++i) {
			checkfit(i);
		}
	}
	for (let i = 0; i <= maxCoins; ++i) {
		let rat;
		if (fun[i] > 0) {
			rat = (fun[i] / i).toFixed(3).padStart(5);
		} else {
			rat = "-----";
		}
		console.log("coins = " + padPrint(i) + "  " + padPrint(fun[i]) + "  " + padPrint(3 * i)
			+ ", rat = " + rat + ", method = " + method[i]);
	}
}

function javaScriptTests() {
	// test out features of javascript here
	console.log("START javascript tests!");
	//testBlackHoleNumbers();
	//testSimultaneousEquations();
	testMagicBag3x();
	//castleCraftMerge();
	/*
	inheritanceTests();
	const codeWord = rudolphSim();
	console.log("codeword = '" + codeWord + "'");
	*/
	//runHeyawake(); // test some heyawake configurations
	//doLadybug(); // ladybugs on leaves puzzle
	//doPosits(); // play with UNUM 3, posits	runScratch();
	//doBenford(); // Benford distribution tests
	console.log("DONE javascript tests!");
}

// a test shape
class SimpleShape1 extends Shape {
	static setupPolyPnts() {
		this.polyPnts = [
			[-.25, .25],
			[0, .5],
			[.25, 0]
		];
		super.setupPolyPnts();
	}

	// very custom draw
	static draw(drawPrim, id, doHilit = false) {
		const ctx = drawPrim.ctx;
		const colAdjust = doHilit ? .3 : 0;
		const colHilit = Bitmap32p.colorAdd("green", colAdjust);
		drawPrim.drawPoly(this.polyPnts, .025, colHilit, "black");
	}

	// no rotation
	static drawLevel(drawPrim, id) {
		// don't rotate the text
		const radius = .025;
		drawPrim.drawCircle([0,0], radius, "brown", null); // center
		const size = radius * 2;
		drawPrim.drawText([0, 0], [size, size], id, "white");
	}

	static {
		this.setupPolyPnts(); // call once, center points,  maybe setup some statics
	}
}

// another test tile
class SimpleShape2 extends Shape {
	static setupPolyPnts() {
		this.polyPnts = [
			[-.125, 0],
			[0, .25],
			[1.125, 0]
		];
		super.setupPolyPnts();
	}

	// very custom draw
	static draw(drawPrim, id, doHilit = false) {
		//const ctx = drawPrim.ctx;
		const colAdjust = doHilit ? .3 : 0;
		const colHilit = Bitmap32p.colorAdd("gray", colAdjust);
		drawPrim.drawPoly(this.polyPnts, .025, colHilit, "blue");
		const radius = .025;
		drawPrim.drawCircle([0,0], radius, "red", ); // center
		const size = radius * 2;
		// rotate the text too
		drawPrim.drawText([0, 0], [size, size], id, "black");
	}

	static {
		this.setupPolyPnts(); // call once, center points,  maybe setup some statics
	}
}

// handle the html elements, do the UI on verticalPanel, and init and proc the other classes
// TODO: for now assume 60hz refresh rate
class MainApp {
	static numInstances = 0; // test static members
	static getNumInstances() { // test static methods
		return MainApp.numInstances;
	}

	constructor() {
		javaScriptTests();
		console.log("\n############# creating instance of MainApp");
		++MainApp.numInstances;

		// vertical panel UI
		this.vp = document.getElementById("verticalPanel");
		this.eles = {}; // keep track of eles in vertical panel

		// add all elements from vp to ele if needed
		// uncomment if you need elements from vp html
		//populateElementIds(this.vp, this.eles);

		// setup 2D drawing environment
		this.plotter2dDiv = document.getElementById("plotter2dDiv");
		this.plotter2dCanvas = document.getElementById("plotter2dCanvas");
		this.ctx = this.plotter2dCanvas.getContext("2d");

		// USER before UI built
		this.#userInit();

		// fire up all instances of the classes that are needed
		// vp (vertical panel) is for UI trans, scale info, reset and USER
		const safe = 0;
		const extraWidth = 4/3 + safe; // show more left and right
		const extraHeight = 1 + safe;
		this.plotter2d = new Plotter2d(
			//this.plotter2dCanvas, this.ctx, window.isMobile ? null : this.vp
			this.plotter2dCanvas, this.ctx, this.vp
			,this.startCenter, this.startZoom, null, extraWidth, extraHeight);
		this.input = new Input(this.plotter2dDiv, this.plotter2dCanvas);
		this.drawPrim = new DrawPrimitives(this.plotter2d);
		this.graphPaper = new GraphPaper(this.drawPrim);

		// USER build UI
		this.#userBuildUI();

		// start it off
		this.dirty = true; // draw at least once
		this.dirtyCount = 100;
		this.#animate();
	}

	// data has 4 elements c0, p0, p1, c1
	// slope of p0 = c0 - p0
	// slope of p1 = p1 - c1
	// return p(t)
	// double controls

	#bezier1d(pntsY, t) {
	// normal controls
	const bMat = [
		[0, 1, 0, 0],
		[1, -1, 0, 0],
		[-2, -1, 2, 1],
		[1, 1, -1, -1]
	];
		const powers = [1, t, t * t, t * t * t];
		const timeRow = [];
		for (let j = 0; j < powers.length; ++j) { // powers
			let sum = 0;
			for (let i = 0; i < powers.length; ++i) { // pnts
				sum += powers[i] * bMat[i][j];
			}
			timeRow.push(sum);
		}
		let sumY = 0;
		for (let i = 0; i < powers.length; ++i) {
			sumY += timeRow[i] * pntsY[i];
		}
		return sumY;
	}

	#bezier2d(origPnts, t) {
		const doBoost = false;
		const moreControl = true;
		// boost controls
		const bMatBoost = [
			[0, 1, 0, 0],
			[3, -3, 0, 0],
			[-6, 3, 0, 3],
			[3, -1, 1, -3]
		];
		// normal controls
		const bMatNormal = [
			[0, 1, 0, 0],
			[1, -1, 0, 0],
			[-2, -1, 2, 1],
			[1, 1, -1, -1]
		];
		const bMat = doBoost ? bMatBoost : bMatNormal;
		let pnts;
		if (moreControl) {
			// increase control points by a factor of 2
			pnts = Array(origPnts.length);
			pnts[0] = [ // C0
				2 * origPnts[0][0] - origPnts[1][0],
				2 * origPnts[0][1] - origPnts[1][1]
			];
			pnts[1] = [ // P0
				origPnts[1][0],
				origPnts[1][1]
			];
			pnts[2] = [ // P1
				origPnts[2][0],
				origPnts[2][1]
			];
			pnts[3] = [ // C1
				2 * origPnts[3][0] - origPnts[2][0],
				2 * origPnts[3][1] - origPnts[2][1]
			];
		} else {
			pnts = origPnts;
		}
		const powers = [1, t, t * t, t * t * t];
		const timeRow = [];
		for (let j = 0; j < powers.length; ++j) { // powers
			let sum = 0;
			for (let i = 0; i < powers.length; ++i) { // pnts
				sum += powers[i] * bMat[i][j];
			}
			timeRow.push(sum);
		}
		let sumP = [0, 0];
		for (let i = 0; i < powers.length; ++i) {
			const pnt = pnts[i];
			for (let d = 0; d < 2; ++d) {
				sumP[d] += timeRow[i] * pnt[d];
			}
		}
		return sumP;
	}

	#strToPoint(str, offset, scale) {
		const splitStr = str.split(",");
		const pnt = [parseFloat(splitStr[0]), parseFloat(splitStr[1])];
		pnt[0] *= scale;
		pnt[0] += offset[0];
		pnt[1] *= -scale;
		pnt[1] += offset[1];
		return pnt;
	}

	#svgPathToPoints(pathStr, offset = [], scale, tweenSegments) {
		//console.log("The path string is:\n'" + pathStr + "'");
		const splitStr = pathStr.trim().split(/\s+/);
		/*
		// show splitStr
		console.log("split len = " + splitStr.length);
		for (let i = 0; i < splitStr.length; ++i) {
			const s = splitStr[i];
			console.log(" Idx " + i + " '" + s + "' len "+ s.length);
		}*/
		let startPoint;
		const points = [];
		let oldPnt, newPnt;
		let C0;
		let C1;
		let bezPnts;
		for (let i = 0; i < splitStr.length; ++i) {
			const tok = splitStr[i];
			//console.log("read idx " + i + " value " + tok);
			switch(tok) {
			case 'M': // mark
				//console.log("M at " + i);
				startPoint = this.#strToPoint(splitStr[i + 1], offset, scale);
				oldPnt = startPoint.slice();
				i += 1;
				//points.push(startPoint);
				break;
			case 'C': // cubic
				//console.log("C at " + i);
				C0 = this.#strToPoint(splitStr[i + 1], offset, scale);
				C1 = this.#strToPoint(splitStr[i + 2], offset, scale);
				newPnt = this.#strToPoint(splitStr[i + 3], offset, scale);
				bezPnts = [C0, oldPnt, newPnt, C1];
				i += 3;
				for (let j = 0; j < tweenSegments; ++j) {
					const bp = this.#bezier2d(bezPnts, j / tweenSegments);
					points.push(bp);
				}
				oldPnt = newPnt;
				break;
			case 'z': // close
			case 'Z':
				//console.log("z at " + i);
				//points.push(startPoint.slice());
				break;
			}
		}
		console.log("num svg points = " + points.length);
		return points;
	}

	#centerPoints(pnts) {
		const sum = vec2.create();
		for (let i = 0; i < pnts.length; ++i) {
			vec2.add(sum, sum, pnts[i]);
		}
		vec2.scale(sum, sum, 1 / pnts.length);
		for (let i = 0; i < pnts.length; ++i) {
			vec2.sub(pnts[i], pnts[i], sum);
		}
	}

	#randomColor() {
		const r = getRandomInt(256);
		const g = getRandomInt(256);
		const b = getRandomInt(256);
		this.vp.style.background = `rgb(${r}, ${g}, ${b}`;
	}

	#calcLinReg() {
		const pnts = this.editPnts2.pnts;
		if (!pnts.length) {
			return {
				start: [-.125, -.125], 
				end: [.125, .125], 
				mean: [0, 0]
			};
		}
		let minX = pnts[0][0];
		let maxX = minX;
		for (let i = 1; i < pnts.length; ++i) {
			const pX = pnts[i][0];
			if (minX < pX) minX = pX;
			if (maxX > pX) maxX = pX;
		}
		// average of endpoints
		const centerX = (minX + maxX) / 2;
		// delta
		const further = 1.25;
		let radX = (maxX - minX) * .5 * further;
		// do start and end
		const startX = centerX - radX;
		const endX = centerX + radX;
		// calc average of all points
		const meanP = vec2.create();
		for (let i = 0; i < pnts.length; ++i) {
			vec2.add(meanP, meanP, pnts[i]);
		}
		vec2.scale(meanP, meanP, 1 / pnts.length);
		// calc m and b from pnts
		let sx = 0;
		let sy = 0;
		let sxx = 0;
		let sxy = 0;
		for (let i = 0; i < pnts.length; ++i) {
			const p = pnts[i];
			sx += p[0];
			sy += p[1];
			sxy += p[0] * p[1];
			sxx += p[0] * p[0];
		}
		const mat = [sxx, sx, sx, pnts.length];
		mat2.invert(mat, mat);
		const vIn = [sxy, sy];
		const vOut = vec2.create();
		vec2.transformMat2(vOut, vIn, mat);
		let m = vOut[0];
		let b = vOut[1];
		const startY = startX * m + b;
		const endY = endX * m + b;

		const result = {start: [startX, startY], end: [endX, endY], mean: meanP};
		return result;
	}

	// USER: add more members or classes to MainApp
	#userInit() {
		// user init section
		this.count = 0; // frame counter
		// measure frame rate
		this.fps;
		this.avgFps = 0;
		this.oldTime; // for delta time
		this.avgFpsObj = new Runavg(500);

		// pnts, some custom drawing
		const numPnts = 4;
		this.pntRad = .15; // size of point
		this.pnts = createArray(numPnts, 2); // array of 'two' dimensional points
		for (let i = 0; i < numPnts; ++i) { // simple parabola curve
			this.pnts[i] = [.25 + .5 * i, 3.5 + 1 * i - .5 * i * i];
		}
		this.editPnts = new EditPnts(this.pnts, this.pntRad); // defaults, no add remove points

		// pnts 2, test add remove points
		const numPnts2 = 6; // some more editable points, test add remove and generic draw
		this.pntRad2 = .05; // size of point
		const pnts2 = createArray(numPnts2, 2); // array of 'two' dimensional points
		for (let i = 0; i < numPnts2; ++i) {
			pnts2[i] = [-5 + .75 * i, -3.5 + .25 * i - .5 * (i % 2)];
		}
		const minPnts2 = 0;
		const maxPnts2 = 8;
		const startAddRemovePoints2 = true;
		this.editPnts2 = new EditPnts(pnts2, this.pntRad2, startAddRemovePoints2, minPnts2, maxPnts2);

		// tiles, test simple tiles
		this.tiles = [];
		
		this.tiles.push(new Tile(SimpleShape1, [-4, 0], degToRad(0)));
		this.tiles.push(new Tile(SimpleShape1, [-4, .375], degToRad(30)));
		this.tiles.push(new Tile(SimpleShape1, [-4, .75], degToRad(45)));
		this.tiles.push(new Tile(SimpleShape2, [4, 0], degToRad(0)));
		this.tiles.push(new Tile(SimpleShape2, [4, .375], degToRad(30)));
		this.tiles.push(new Tile(SimpleShape2, [4, .75], degToRad(45))); 
		this.editTiles = new EditTiles(this.tiles);

		// pnts 3, test inside outside stuff, first start with a line
		// try some Bezier curves
		// 1d points
		this.pnts3 = [
			[-2, 1.9],
			[-3, 2.2],
			[-2, 1.5],
			[-3, 1.8]
		];
		this.pntRad3 = .05; // size of point
		this.editPnts3 = new EditPnts(this.pnts3, this.pntRad3); // defaults, no add remove points

		// 2d points
		this.pnts4 = [
			[2, -3],
			[1, -2],
			[5, -2],
			[4, -3]
		];
		this.pnts4b = [
			[-2, 2.9],
			[-3, 3.2],
			[-2, 2.5],
			[-3, 2.8]
		];
		this.pntRad4 = .05; // size of point
		this.editPnts4 = new EditPnts(this.pnts4, this.pntRad4); // defaults, no add remove points

		// svg path string
		const pathStr = svgPath_8thNote;
		const offset = [0, 0];
		const scale = .025;
		const tweenSegments = 4;
		this.pnts5 = this.#svgPathToPoints(pathStr, offset, scale, tweenSegments);
		this.#centerPoints(this.pnts5);
		const testGrid = false;
		if (testGrid) {
			// an array of points to test against Tiles
			this.testPntsGrid = []; 
			const minX = -1;
			const maxX = 1;
			const minY = -1;
			const maxY = 1;
			const numX = 80;
			const numY = 80;
			for (let j = 0; j < numY; ++j) {
				let Y = minY + (maxY - minY) * j / (numY - 1);
				for (let i = 0; i < numX; ++i) {
					let X = minX + (maxX - minX) * i / (numX - 1);
					const pnt = [X, Y];
					this.testPntsGrid.push(pnt);
				}
			}
		}

		// before firing up Plotter2d
		this.startCenter = [0, 0];
		this.startZoom = .2;
	}

	#userBuildUI() {
		if (window.isMobile) {
			makeEle(this.vp, "button", null, null, "Random color", this.#randomColor.bind(this));
			//return;
		}
		makeEle(this.vp, "br");
		makeEle(this.vp, "pre", null, null, "Use middle mouse button");
		makeEle(this.vp, "pre", null, null, "to add and remove points");

		makeEle(this.vp, "hr");
		this.eles.textInfoLog = makeEle(this.vp, "pre", null, null, "textInfoLog");
		makeEle(this.vp, "button", null, null, "Reset Counter", this.#resetCounter.bind(this));
		makeEle(this.vp, "button", null, null, "Reset Counter 10000", 
			() => {
				this.count = 10000;
			}
		);
		makeEle(this.vp, "hr");
		{
			const label = "test combo";
			const min = 33;
			const max = 87;
			const start = 44;
			const step = 3;
			const precision = 4;
			const callback = null;
			new makeEleSliderCombo(this.vp, label, min, max, start, step, precision, callback);
		}
		makeEle(this.vp, "hr");
		makeEle(this.vp, "span", null, "marg", "Add remove points");
		this.eles.addRemovePoints = makeEle(this.vp, "input", "addRemovePoints", null, "ho", (val) => {
			this.editPnts2.setAddRemove(val);
			this.dirty = true;
		}, "checkbox");
		this.eles.addRemovePoints.checked = this.editPnts2.getAddRemove();
	}		
	
	#userProc() {
		// proc
		//this.dirty = true;
		// update FPS
		if (this.oldTime === undefined) {
			this.oldTime = performance.now();
			this.fps = 0;
		} else {
			const newTime = performance.now();
			const delTime =  newTime - this.oldTime;
			this.oldTime = newTime;
			this.fps = 1000 / delTime;
		}
		this.avgFps = this.avgFpsObj.add(this.fps);
		// pass in the buttons and the user/cam space mouse from drawPrim
		this.dirty = this.editPnts.proc(this.input.mouse, this.plotter2d.userMouse) || this.dirty;
		this.dirty = this.editPnts2.proc(this.input.mouse, this.plotter2d.userMouse) || this.dirty;
		this.dirty = this.editTiles.proc(this.input.mouse, this.plotter2d.userMouse) || this.dirty;
		this.dirty = this.editPnts3.proc(this.input.mouse, this.plotter2d.userMouse) || this.dirty;
		this.dirty = this.editPnts4.proc(this.input.mouse, this.plotter2d.userMouse) || this.dirty;
		// constrain 4 points for 1D Bezier to fixed X positions
		const constrain = [-2, -3, -2, -3]; // C0, P0, P1, C1
		for (let i = 0; i < this.pnts3.length; ++i) {
			this.pnts3[i][0] = constrain[i];
		}
		++this.count;
	}

	#userDraw() {
		//return;
		// pnts
		this.editPnts.draw(this.drawPrim, this.plotter2d.userMouse);
		// draw some extra stuff like midpoints
		const mids = [];
		for (let i = 0; i < this.pnts.length; ++i) {
			const p0 = this.pnts[i];
			const p1 = this.pnts[(i + 1) % this.pnts.length];
			const mid = vec2.create();
			//const p1 = this.pnts[i + 1];
			this.drawPrim.drawLine(p0, p1, .03, "darkgray");
			midPnt(mid, p0, p1);
			mids.push(mid);
			this.drawPrim.drawCircleO(mid, .05, undefined, "magenta");
		}
    	this.drawPrim.drawLinesParametric(mids, .01, 0, close = true);

		// pnts 2, test add remove points
		this.editPnts2.draw(this.drawPrim, this.plotter2d.userMouse);

		// tiles, manipulate polygons, drag and rotate
		this.editTiles.draw(this.drawPrim);

		// pnts 3, test 1D Bezier curves, 4 y values, c0, p0, p1, c1
		this.editPnts3.draw(this.drawPrim, this.plotter2d.userMouse);
		const numInterpPoints = 20;
		const stepSizeX = 1 / numInterpPoints;
		let pntsY = [];
		// just the Y component
		const dataY = [];
		for (let i = 0; i < this.pnts3.length; ++i) {
			dataY.push(this.pnts3[i][1]);
		}
		// interpolate and draw all the Y data points
		for (let i = 0; i <= numInterpPoints; ++i) {
			const t = i / numInterpPoints;
			const pntY = this.#bezier1d(dataY, t);
			pntsY.push(pntY);
		}
		this.drawPrim.drawLinesSimple(pntsY, .025, .04
			, -3, stepSizeX
			, undefined, "darkred");

		// pnts 4, test 2D Bezier curves, 4 2D points, c0, p0, p1, c1
		this.editPnts4.draw(this.drawPrim, this.plotter2d.userMouse);
		const pnts = [];
		for (let i = 0; i <= numInterpPoints; ++i) {
			const t = i / numInterpPoints;
			const pnt = this.#bezier2d(this.pnts4, t);
			pnts.push(pnt);
		}
		this.drawPrim.drawLinesParametric(pnts, .025, .04, undefined
			, undefined, "darkred");

		this.drawPrim.drawLinesParametric(this.pnts5, .0125, .02
			//,undefined, undefined, undefined, undefined, true); // ndcscale = true
		);
		if (this.testPntsGrid) {
			// test point grid with last tile
			const tile = this.editTiles.tiles[this.editTiles.tiles.length - 1];
			for (let pnt of this.testPntsGrid) {
				const inside = tile.isInside(pnt);
				this.drawPrim.drawCircle(pnt, .0075, inside ? "black" : "red"); // black inside, red outside
			}
		}
		if (this.input.mouse.mbut[Mouse.LEFT]) {
			let pnt = this.plotter2d.userMouse;
			this.drawPrim.drawCircleO(pnt, .3, .05, "blue"); // test touch
		}
		// do linear regression
		const result = this.#calcLinReg();
		this.drawPrim.drawLine(result.start, result.end, .02, "red");
		this.drawPrim.drawCircleO(result.mean, .05, .01, "blue");
	}

	// USER: update some of the UI in vertical panel if there is some in the HTML
	#userUpdateInfo() {
		let countStr = "Frame Count = " + this.count;
		countStr += "\nDirty Count = " + this.dirtyCount;
		countStr += "\nAvg fps = " + this.avgFps.toFixed(2);
		countStr += "\n";
		countStr += this.input.mouse.stats;
		this.eles.textInfoLog.innerText = countStr;
	}

	// proc
	#animate() {
		// proc
		// update input system
		this.input.proc();
		this.dirty = this.plotter2d.proc(this.vp, this.input.mouse, Mouse.RIGHT) || this.dirty;
		// USER: do USER stuff
		this.#userProc(); // proc

		//this.dirty = true; // test, always draw every frame
		//this.dirty = false;
		// draw when dirty
		if (this.dirty) {
			this.plotter2d.clearCanvas();
			// interact with mouse, calc all spaces
			// goto user/cam space
			this.plotter2d.setSpace(Plotter2d.spaces.USER);
			// now in user/cam space
			this.graphPaper.draw("X", "Y");
			// USER: do USER stuff
			this.#userDraw(); //draw
		}
		// update UI, text
		//if (!window.isMobile) {
			this.#userUpdateInfo();
		//}

		if (this.dirty) {
			this.dirtyCount = 100;
		} else {
			--this.dirtyCount;
			if (this.dirtyCount < 0) {
				this.dirtyCount = 0;
			}
		}
		this.dirty = false; // turn off drawing unless something changes

		// keep animation going
		requestAnimationFrame(() => this.#animate());
	}

	#resetCounter() {
		this.count = 0;
	}
}

const mainApp = new MainApp();
console.log("Num instances of MainApp = " + MainApp.getNumInstances()); // and test static methods
