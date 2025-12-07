gdjs._51228_47785_50630_45716_32_51109_47732Code = {};
gdjs._51228_47785_50630_45716_32_51109_47732Code.localVariables = [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.idToCallbackMap = new Map();
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite2Objects1= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite2Objects2= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite3Objects1= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite3Objects2= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite4Objects1= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite4Objects2= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewTextObjects1= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewTextObjects2= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewText2Objects1= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewText2Objects2= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite5Objects1= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite5Objects2= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects1= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects2= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects1= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects2= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite7Objects1= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite7Objects2= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite11Objects1= [];
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite11Objects2= [];


gdjs._51228_47785_50630_45716_32_51109_47732Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_959547732Code_9546GDNewSprite4Objects1Objects = Hashtable.newFrom({"NewSprite4": gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite4Objects1});
gdjs._51228_47785_50630_45716_32_51109_47732Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_959547732Code_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite3Objects1});
gdjs._51228_47785_50630_45716_32_51109_47732Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_959547732Code_9546GDNewSprite3Objects1Objects = Hashtable.newFrom({"NewSprite3": gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite3Objects1});
gdjs._51228_47785_50630_45716_32_51109_47732Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_959547732Code_9546GDNewSprite5Objects1Objects = Hashtable.newFrom({"NewSprite5": gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite5Objects1});
gdjs._51228_47785_50630_45716_32_51109_47732Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_959547732Code_9546GDNewSprite5Objects1Objects = Hashtable.newFrom({"NewSprite5": gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite5Objects1});
gdjs._51228_47785_50630_45716_32_51109_47732Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51228_47785_50630_45716_32_51109_47732Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_959547732Code_9546GDNewSprite4Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "식물도감", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51228_47785_50630_45716_32_51109_47732Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_959547732Code_9546GDNewSprite3Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite4Objects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite3Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51228_47785_50630_45716_32_51109_47732Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_959547732Code_9546GDNewSprite3Objects1Objects, runtimeScene, true, true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite4Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite5Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51228_47785_50630_45716_32_51109_47732Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_959547732Code_9546GDNewSprite5Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects1);
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite5Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._51228_47785_50630_45716_32_51109_47732Code.mapOfGDgdjs_9546_959551228_959547785_959550630_959545716_959532_959551109_959547732Code_9546GDNewSprite5Objects1Objects, runtimeScene, true, true);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite6"), gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects1);
{for(var i = 0, len = gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects1.length ;i < len;++i) {
    gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Untitled.mp3", true, 100, 1);
}
}

}


};

gdjs._51228_47785_50630_45716_32_51109_47732Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite2Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite2Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite3Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite3Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite4Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite4Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewTextObjects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewTextObjects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewText2Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewText2Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite5Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite5Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite7Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite7Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite11Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite11Objects2.length = 0;

gdjs._51228_47785_50630_45716_32_51109_47732Code.eventsList0(runtimeScene);
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite2Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite2Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite3Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite3Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite4Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite4Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewTextObjects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewTextObjects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewText2Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewText2Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite5Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite5Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite6Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite7Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite7Objects2.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite11Objects1.length = 0;
gdjs._51228_47785_50630_45716_32_51109_47732Code.GDNewSprite11Objects2.length = 0;


return;

}

gdjs['_51228_47785_50630_45716_32_51109_47732Code'] = gdjs._51228_47785_50630_45716_32_51109_47732Code;
