(function (cjs, an) {

var p; // shortcut to reference prototypes
var lib={};var ss={};var img={};
lib.ssMetadata = [];


(lib.AnMovieClip = function(){
	this.actionFrames = [];
	this.ignorePause = false;
	this.gotoAndPlay = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndPlay.call(this,positionOrLabel);
	}
	this.play = function(){
		cjs.MovieClip.prototype.play.call(this);
	}
	this.gotoAndStop = function(positionOrLabel){
		cjs.MovieClip.prototype.gotoAndStop.call(this,positionOrLabel);
	}
	this.stop = function(){
		cjs.MovieClip.prototype.stop.call(this);
	}
}).prototype = p = new cjs.MovieClip();
// symbols:



(lib.bgbonds = function() {
	this.initialize(img.bgbonds);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,320,312);


(lib.bgiluma = function() {
	this.initialize(img.bgiluma);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,320,319);


(lib.bgveev = function() {
	this.initialize(img.bgveev);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,320,277);


(lib.BG01 = function() {
	this.initialize(img.BG01);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,320,480);


(lib.black = function() {
	this.initialize(img.black);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1000,1000);


(lib.bondsblue = function() {
	this.initialize(img.bondsblue);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1000,1000);


(lib.bondsop = function() {
	this.initialize(img.bondsop);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,124,167);


(lib.c01 = function() {
	this.initialize(img.c01);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,20,19);


(lib.c02 = function() {
	this.initialize(img.c02);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,20,19);


(lib.curiouslatin = function() {
	this.initialize(img.curiouslatin);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,148,46);


(lib.deviceveev = function() {
	this.initialize(img.deviceveev);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1000,1000);


(lib.ilumaop = function() {
	this.initialize(img.ilumaop);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,126,240);


(lib.logo = function() {
	this.initialize(img.logo);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,42,40);


(lib.prime01 = function() {
	this.initialize(img.prime01);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,93,179);


(lib.prime02 = function() {
	this.initialize(img.prime02);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,93,178);


(lib.prime03 = function() {
	this.initialize(img.prime03);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,89,177);


(lib.prime04 = function() {
	this.initialize(img.prime04);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,93,180);


(lib.primeb1 = function() {
	this.initialize(img.primeb1);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,23,23);


(lib.primeb2 = function() {
	this.initialize(img.primeb2);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,23,23);


(lib.primeb3 = function() {
	this.initialize(img.primeb3);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,23,23);


(lib.primeb4 = function() {
	this.initialize(img.primeb4);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,23,23);


(lib.red = function() {
	this.initialize(img.red);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,1000,1000);


(lib.text01 = function() {
	this.initialize(img.text01);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,223,73);


(lib.txtbonds = function() {
	this.initialize(img.txtbonds);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,75,29);


(lib.txtilumai = function() {
	this.initialize(img.txtilumai);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,90,28);


(lib.txtveev = function() {
	this.initialize(img.txtveev);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,64,28);


(lib.veevop = function() {
	this.initialize(img.veevop);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,110,221);


(lib.warning = function() {
	this.initialize(img.warning);
}).prototype = p = new cjs.Bitmap();
p.nominalBounds = new cjs.Rectangle(0,0,320,53);// helper functions:

function mc_symbol_clone() {
	var clone = this._cloneProps(new this.constructor(this.mode, this.startPosition, this.loop, this.reversed));
	clone.gotoAndStop(this.currentFrame);
	clone.paused = this.paused;
	clone.framerate = this.framerate;
	return clone;
}

function getMCSymbolPrototype(symbol, nominalBounds, frameBounds) {
	var prototype = cjs.extend(symbol, cjs.MovieClip);
	prototype.clone = mc_symbol_clone;
	prototype.nominalBounds = nominalBounds;
	prototype.frameBounds = frameBounds;
	return prototype;
	}


(lib.veev = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.veevop();
	this.instance.setTransform(-55,-110.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.veev, new cjs.Rectangle(-55,-110.5,110,221), null);


(lib.txt01 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.text01();
	this.instance.setTransform(-111.5,-36.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.txt01, new cjs.Rectangle(-111.5,-36.5,223,73), null);


(lib.stageBtn = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_3
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.2)").s().p("A6KNcIAA63MA0VAAAIAAa3g");
	this.shape.setTransform(0,0.025);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.stageBtn, new cjs.Rectangle(-167.5,-85.9,335,171.9), null);


(lib.iluma = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.ilumaop();
	this.instance.setTransform(-63,-120);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.iluma, new cjs.Rectangle(-63,-120,126,240), null);


(lib.dev_veev = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.deviceveev();
	this.instance.setTransform(-171.4,-171.4,0.3428,0.3428);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.dev_veev, new cjs.Rectangle(-171.4,-171.4,342.8,342.8), null);


(lib.dev_prime = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.prime01();
	this.instance.setTransform(-46.5,-89.5);

	this.instance_1 = new lib.prime02();
	this.instance_1.setTransform(-46.5,-89.5);

	this.instance_2 = new lib.prime03();
	this.instance_2.setTransform(-47,-90,1.0449,1.0449);

	this.instance_3 = new lib.prime04();
	this.instance_3.setTransform(-46.5,-89.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-47,-90,93.5,185);


(lib.dev_bonds = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.bondsblue();
	this.instance.setTransform(-157.2,-157.2,0.3145,0.3145);

	this.instance_1 = new lib.red();
	this.instance_1.setTransform(-157.2,-157.2,0.3145,0.3145);

	this.instance_2 = new lib.black();
	this.instance_2.setTransform(-157.2,-157.2,0.3145,0.3145);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	this._renderFirstFrame();

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = new cjs.Rectangle(-157.2,-157.2,314.5,314.5);


(lib.curious = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.curiouslatin();
	this.instance.setTransform(-43.6,-13.55,0.5892,0.5892);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.curious, new cjs.Rectangle(-43.6,-13.5,87.2,27.1), null);


(lib.c02_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.c02();
	this.instance.setTransform(-10,-9.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.c02_1, new cjs.Rectangle(-10,-9.5,20,19), null);


(lib.c01_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.c01();
	this.instance.setTransform(-10,-9.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.c01_1, new cjs.Rectangle(-10,-9.5,20,19), null);


(lib.bonds = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.bondsop();
	this.instance.setTransform(-62,-83.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bonds, new cjs.Rectangle(-62,-83.5,124,167), null);


(lib.bg1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.BG01();
	this.instance.setTransform(-160,-240);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bg1, new cjs.Rectangle(-160,-240,320,480), null);


(lib.bgveev_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.bgveev();
	this.instance.setTransform(-160,-138.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bgveev_1, new cjs.Rectangle(-160,-138.5,320,277), null);


(lib.bgiluma_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.bgiluma();
	this.instance.setTransform(-283.75,-282.85,1.7734,1.7734);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bgiluma_1, new cjs.Rectangle(-283.7,-282.8,567.5,565.7), null);


(lib.bgbonds_1 = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.bgbonds();
	this.instance.setTransform(-160,-156);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.bgbonds_1, new cjs.Rectangle(-160,-156,320,312), null);


(lib.b1d = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.primeb4();
	this.instance.setTransform(-11.5,-11.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.b1d, new cjs.Rectangle(-11.5,-11.5,23,23), null);


(lib.b1c = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.primeb3();
	this.instance.setTransform(-11.5,-11.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.b1c, new cjs.Rectangle(-11.5,-11.5,23,23), null);


(lib.b1b = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.primeb2();
	this.instance.setTransform(-11.5,-11.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.b1b, new cjs.Rectangle(-11.5,-11.5,23,23), null);


(lib.b1a = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	// Layer_1
	this.instance = new lib.primeb1();
	this.instance.setTransform(-11.5,-11.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	this._renderFirstFrame();

}).prototype = getMCSymbolPrototype(lib.b1a, new cjs.Rectangle(-11.5,-11.5,23,23), null);


// stage content:
(lib.IqosAll = function(mode,startPosition,loop,reversed) {
if (loop == null) { loop = true; }
if (reversed == null) { reversed = false; }
	var props = new Object();
	props.mode = mode;
	props.startPosition = startPosition;
	props.labels = {};
	props.loop = loop;
	props.reversed = reversed;
	cjs.MovieClip.apply(this,[props]);

	this.actionFrames = [88,109,129];
	// timeline functions:
	this.frame_88 = function() {
		//iluma
		this.il_01.addEventListener("click", () => {
		    this.dev_iluma.gotoAndStop(0);
		});
		this.il_02.addEventListener("click", () => {
		    this.dev_iluma.gotoAndStop(1);
		});
		this.il_03.addEventListener("click", () => {
		    this.dev_iluma.gotoAndStop(2);
		});
		this.il_04.addEventListener("click", () => {
		    this.dev_iluma.gotoAndStop(3);
		});
		
		//bonds
		this.bo_01.addEventListener("click", () => {
		    this.dev_bonds.gotoAndStop(0);
		});
		this.bo_02.addEventListener("click", () => {
		    this.dev_bonds.gotoAndStop(1);
		});
		this.bo_03.addEventListener("click", () => {
		    this.dev_bonds.gotoAndStop(2);
		});
		this.dev_bonds.stop();
		this.dev_iluma.stop();
	}
	this.frame_109 = function() {
		// Invisible stage button (opens URL)
		this.btn_iluma.addEventListener("click", function() {
		    setTimeout(function() {  //Bypass popup blockers
		        window.open("https://www.iqos.com/id/id/iqos-tembakau-yang-dipanaskan/perangkat-iqos-iluma.html", "_blank");
		    }, 100);
		}.bind(this));
		this.btn_bonds.addEventListener("click", function() {
		    setTimeout(function() {  //Bypass popup blockers
		        window.open("https://www.iqos.com/id/id/iqos-tembakau-yang-dipanaskan/bonds-by-iqos.html", "_blank");
		    }, 100);
		}.bind(this));
		this.btn_veev.addEventListener("click", function() {
		    setTimeout(function() {  //Bypass popup blockers
		        window.open("https://www.veev.id/id/id/temukan-vape/perangkat-vape-pod-veev-one.html", "_blank");
		    }, 100);
		}.bind(this));
		
		
		
		
		
		this.btn_iluma.alpha = 0.05;
		this.btn_bonds.alpha = 0.05;
		this.btn_veev.alpha = 0.05;
	}
	this.frame_129 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(88).call(this.frame_88).wait(21).call(this.frame_109).wait(20).call(this.frame_129).wait(21));

	// Layer_17
	this.instance = new lib.logo();
	this.instance.setTransform(14,14);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(150));

	// Layer_2
	this.instance_1 = new lib.warning();
	this.instance_1.setTransform(0,427);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(150));

	// Layer_6
	this.instance_2 = new lib.veev();
	this.instance_2.setTransform(183,360.2,0.227,0.227,0,0,0,-41.6,86.5);
	this.instance_2.alpha = 0;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(19).to({_off:false},0).to({regX:-41.7,regY:86.6,scaleX:1,scaleY:1,x:203.85,y:377.85,alpha:1},15).wait(30).to({regX:-41.6,regY:86.8,scaleX:0.5154,scaleY:0.5154,x:184.1,y:291.55,alpha:0},10).to({_off:true},1).wait(75));

	// Layer_5
	this.instance_3 = new lib.iluma();
	this.instance_3.setTransform(165.55,348.15,0.3786,0.3786,0,0,0,-3.1,95.4);
	this.instance_3.alpha = 0;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(24).to({_off:false},0).to({regX:-3.2,scaleX:1,scaleY:1,x:167.8,y:361.75,alpha:1},15).wait(25).to({regY:95.5,scaleX:0.5154,scaleY:0.5154,x:165.5,y:283.2,alpha:0},10).to({_off:true},1).wait(75));

	// Layer_4
	this.instance_4 = new lib.bonds();
	this.instance_4.setTransform(131.05,332.45,0.528,0.528,0,0,0,43.3,68.2);
	this.instance_4.alpha = 0;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(29).to({_off:false},0).to({scaleX:1,scaleY:1,alpha:1},15).wait(20).to({regX:43.5,scaleX:0.5154,scaleY:0.5154,x:146.6,y:268.05,alpha:0},10).to({_off:true},1).wait(75));

	// Layer_3
	this.instance_5 = new lib.txt01();
	this.instance_5.setTransform(160.5,92.5,1.1727,1.1727);
	this.instance_5.alpha = 0;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(14).to({_off:false},0).to({scaleX:1,scaleY:1,y:107.8,alpha:1},11).wait(44).to({y:75.7,alpha:0},5).to({_off:true},1).wait(75));

	// Layer_1
	this.instance_6 = new lib.bg1();
	this.instance_6.setTransform(160.3,240.2,3.22,3.22,0,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).to({regX:0,regY:0,scaleX:1.3002,scaleY:1.3002,x:160,y:240},19).wait(45).to({regY:0.1,scaleX:2.547,scaleY:2.547,y:240.25,alpha:0},10).to({_off:true},1).wait(75));

	// Layer_19
	this.bo_03 = new lib.b1d();
	this.bo_03.name = "bo_03";
	this.bo_03.setTransform(25.5,315.05,1,1,90);

	this.bo_02 = new lib.c02_1();
	this.bo_02.name = "bo_02";
	this.bo_02.setTransform(25.5,284,1.21,1.2105,90);

	this.bo_01 = new lib.c01_1();
	this.bo_01.name = "bo_01";
	this.bo_01.setTransform(25.5,252.35,1.21,1.2105,90);

	this.il_04 = new lib.b1d();
	this.il_04.name = "il_04";
	this.il_04.setTransform(293.85,110.5,1,1,90);

	this.il_03 = new lib.b1c();
	this.il_03.name = "il_03";
	this.il_03.setTransform(293.85,84,1,1,90);

	this.il_02 = new lib.b1b();
	this.il_02.name = "il_02";
	this.il_02.setTransform(293.85,57.5,1,1,90);

	this.il_01 = new lib.b1a();
	this.il_01.name = "il_01";
	this.il_01.setTransform(293.85,31,1,1,90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.il_01},{t:this.il_02},{t:this.il_03},{t:this.il_04},{t:this.bo_01},{t:this.bo_02},{t:this.bo_03}]},88).wait(62));

	// Layer_21
	this.btn_veev = new lib.stageBtn();
	this.btn_veev.name = "btn_veev";
	this.btn_veev.setTransform(163.1,396.85,0.9712,0.796,0,0,-15.1666,0.1,0.5);

	this.btn_iluma = new lib.stageBtn();
	this.btn_iluma.name = "btn_iluma";
	this.btn_iluma.setTransform(137.1,68.7,0.8432,0.7973,0,0,-15.2613,0.2,0.4);

	this.btn_bonds = new lib.stageBtn();
	this.btn_bonds.name = "btn_bonds";
	this.btn_bonds.setTransform(182.5,240,0.8513,0.8129,0,0,-15.228,0.1,0.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.btn_bonds},{t:this.btn_iluma},{t:this.btn_veev}]},109).wait(41));

	// Layer_16
	this.instance_7 = new lib.txtbonds();
	this.instance_7.setTransform(181,218);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(88).to({_off:false},0).wait(62));

	// Layer_15
	this.instance_8 = new lib.txtveev();
	this.instance_8.setTransform(128,347);
	this.instance_8._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(88).to({_off:false},0).wait(62));

	// Layer_14
	this.instance_9 = new lib.txtilumai();
	this.instance_9.setTransform(50,94);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(88).to({_off:false},0).wait(62));

	// Layer_18
	this.instance_10 = new lib.curious();
	this.instance_10.setTransform(159.6,404.55,1.3245,1.3245);
	this.instance_10.alpha = 0;
	this.instance_10._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(94).to({_off:false},0).to({scaleX:1,scaleY:1,alpha:1},5).wait(51));

	// Layer_12
	this.instance_11 = new lib.dev_veev();
	this.instance_11.setTransform(408.55,573.95,1,1,-78.5032);
	this.instance_11._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(79).to({_off:false},0).to({x:297.7,y:395.85},9).wait(62));

	// Layer_11
	this.instance_12 = new lib.dev_bonds();
	this.instance_12.setTransform(-75.75,421.55);
	this.instance_12._off = true;

	this.dev_bonds = new lib.dev_bonds();
	this.dev_bonds.name = "dev_bonds";
	this.dev_bonds.setTransform(55.45,263.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_12}]},79).to({state:[{t:this.dev_bonds}]},9).wait(62));
	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(79).to({_off:false},0).to({_off:true,x:55.45,y:263.5},9).wait(62));

	// Layer_9
	this.instance_13 = new lib.bgbonds_1();
	this.instance_13.setTransform(-160,313.75);
	this.instance_13.alpha = 0;
	this.instance_13._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(79).to({_off:false},0).to({x:160,y:249.5,alpha:1},9).wait(62));

	// Layer_13
	this.instance_14 = new lib.dev_prime();
	this.instance_14.setTransform(444.25,282.6,1.2036,1.2036,-44.9995,0,0,0.1,0.1);
	this.instance_14._off = true;

	this.dev_iluma = new lib.dev_prime();
	this.dev_iluma.name = "dev_iluma";
	this.dev_iluma.setTransform(273.45,111.8,1.2036,1.2036,-44.9995,0,0,0.1,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance_14}]},79).to({state:[{t:this.dev_iluma}]},9).wait(62));
	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(79).to({_off:false},0).to({_off:true,x:273.45,y:111.8},9).wait(62));

	// Layer_10
	this.instance_15 = new lib.bgveev_1();
	this.instance_15.setTransform(504.6,253.25);
	this.instance_15.alpha = 0;
	this.instance_15._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(79).to({_off:false},0).to({x:160,y:341.5,alpha:1},9).wait(62));

	// Layer_7
	this.instance_16 = new lib.bgiluma_1();
	this.instance_16.setTransform(196,209.85,1.6767,1.6767,0,0,0,0.2,0);
	this.instance_16.alpha = 0;
	this.instance_16._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(75).to({_off:false},0).to({regX:0,scaleX:0.5626,scaleY:0.5626,x:160.35,y:159.1,alpha:1},14).wait(61));

	// Layer_8
	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(225,81,80,0.8)").ss(1,1,1).p("EgcIgpHMA4RAAAMAAABSPMg4RAAAg");
	this.shape.setTransform(164.475,244.35);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#177E8D").s().p("EgcIApIMAAAhSPMA4RAAAMAAABSPg");
	this.shape_1.setTransform(164.475,244.35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(150));

	this._renderFirstFrame();

}).prototype = p = new lib.AnMovieClip();
p.nominalBounds = new cjs.Rectangle(-195.2,-292.9,870.4000000000001,1305.6);
// library properties:
lib.properties = {
	id: 'AF3234BCEAA65B4BABFFE082FB7DDA74',
	width: 320,
	height: 480,
	fps: 24,
	color: "#FFFFFF",
	opacity: 1.00,
	manifest: [
		{src:"images/bgbonds.png", id:"bgbonds"},
		{src:"images/bgiluma.png", id:"bgiluma"},
		{src:"images/bgveev.png", id:"bgveev"},
		{src:"images/BG01.png", id:"BG01"},
		{src:"images/black.png", id:"black"},
		{src:"images/bondsblue.png", id:"bondsblue"},
		{src:"images/bondsop.png", id:"bondsop"},
		{src:"images/c01.png", id:"c01"},
		{src:"images/c02.png", id:"c02"},
		{src:"images/curiouslatin.png", id:"curiouslatin"},
		{src:"images/deviceveev.png", id:"deviceveev"},
		{src:"images/ilumaop.png", id:"ilumaop"},
		{src:"images/logo.png", id:"logo"},
		{src:"images/prime01.png", id:"prime01"},
		{src:"images/prime02.png", id:"prime02"},
		{src:"images/prime03.png", id:"prime03"},
		{src:"images/prime04.png", id:"prime04"},
		{src:"images/primeb1.png", id:"primeb1"},
		{src:"images/primeb2.png", id:"primeb2"},
		{src:"images/primeb3.png", id:"primeb3"},
		{src:"images/primeb4.png", id:"primeb4"},
		{src:"images/red.png", id:"red"},
		{src:"images/text01.png", id:"text01"},
		{src:"images/txtbonds.png", id:"txtbonds"},
		{src:"images/txtilumai.png", id:"txtilumai"},
		{src:"images/txtveev.png", id:"txtveev"},
		{src:"images/veevop.png", id:"veevop"},
		{src:"images/warning.png", id:"warning"}
	],
	preloads: []
};



// bootstrap callback support:

(lib.Stage = function(canvas) {
	createjs.Stage.call(this, canvas);
}).prototype = p = new createjs.Stage();

p.setAutoPlay = function(autoPlay) {
	this.tickEnabled = autoPlay;
}
p.play = function() { this.tickEnabled = true; this.getChildAt(0).gotoAndPlay(this.getTimelinePosition()) }
p.stop = function(ms) { if(ms) this.seek(ms); this.tickEnabled = false; }
p.seek = function(ms) { this.tickEnabled = true; this.getChildAt(0).gotoAndStop(lib.properties.fps * ms / 1000); }
p.getDuration = function() { return this.getChildAt(0).totalFrames / lib.properties.fps * 1000; }

p.getTimelinePosition = function() { return this.getChildAt(0).currentFrame / lib.properties.fps * 1000; }

an.bootcompsLoaded = an.bootcompsLoaded || [];
if(!an.bootstrapListeners) {
	an.bootstrapListeners=[];
}

an.bootstrapCallback=function(fnCallback) {
	an.bootstrapListeners.push(fnCallback);
	if(an.bootcompsLoaded.length > 0) {
		for(var i=0; i<an.bootcompsLoaded.length; ++i) {
			fnCallback(an.bootcompsLoaded[i]);
		}
	}
};

an.compositions = an.compositions || {};
an.compositions['AF3234BCEAA65B4BABFFE082FB7DDA74'] = {
	getStage: function() { return exportRoot.stage; },
	getLibrary: function() { return lib; },
	getSpriteSheet: function() { return ss; },
	getImages: function() { return img; }
};

an.compositionLoaded = function(id) {
	an.bootcompsLoaded.push(id);
	for(var j=0; j<an.bootstrapListeners.length; j++) {
		an.bootstrapListeners[j](id);
	}
}

an.getComposition = function(id) {
	return an.compositions[id];
}


an.makeResponsive = function(isResp, respDim, isScale, scaleType, domContainers) {		
	var lastW, lastH, lastS=1;		
	window.addEventListener('resize', resizeCanvas);		
	resizeCanvas();		
	function resizeCanvas() {			
		var w = lib.properties.width, h = lib.properties.height;			
		var iw = window.innerWidth, ih=window.innerHeight;			
		var pRatio = window.devicePixelRatio || 1, xRatio=iw/w, yRatio=ih/h, sRatio=1;			
		if(isResp) {                
			if((respDim=='width'&&lastW==iw) || (respDim=='height'&&lastH==ih)) {                    
				sRatio = lastS;                
			}				
			else if(!isScale) {					
				if(iw<w || ih<h)						
					sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==1) {					
				sRatio = Math.min(xRatio, yRatio);				
			}				
			else if(scaleType==2) {					
				sRatio = Math.max(xRatio, yRatio);				
			}			
		}
		domContainers[0].width = w * pRatio * sRatio;			
		domContainers[0].height = h * pRatio * sRatio;
		domContainers.forEach(function(container) {				
			container.style.width = w * sRatio + 'px';				
			container.style.height = h * sRatio + 'px';			
		});
		stage.scaleX = pRatio*sRatio;			
		stage.scaleY = pRatio*sRatio;
		lastW = iw; lastH = ih; lastS = sRatio;            
		stage.tickOnUpdate = false;            
		stage.update();            
		stage.tickOnUpdate = true;		
	}
}
an.handleSoundStreamOnTick = function(event) {
	if(!event.paused){
		var stageChild = stage.getChildAt(0);
		if(!stageChild.paused || stageChild.ignorePause){
			stageChild.syncStreamSounds();
		}
	}
}
an.handleFilterCache = function(event) {
	if(!event.paused){
		var target = event.target;
		if(target){
			if(target.filterCacheList){
				for(var index = 0; index < target.filterCacheList.length ; index++){
					var cacheInst = target.filterCacheList[index];
					if((cacheInst.startFrame <= target.currentFrame) && (target.currentFrame <= cacheInst.endFrame)){
						cacheInst.instance.cache(cacheInst.x, cacheInst.y, cacheInst.w, cacheInst.h);
					}
				}
			}
		}
	}
}


})(createjs = createjs||{}, AdobeAn = AdobeAn||{});
var createjs, AdobeAn;