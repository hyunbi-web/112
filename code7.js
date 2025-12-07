gdjs._49885_479324Code = {};
gdjs._49885_479324Code.localVariables = [];
gdjs._49885_479324Code.idToCallbackMap = new Map();
gdjs._49885_479324Code.GDNewSpriteObjects1= [];
gdjs._49885_479324Code.GDNewSpriteObjects2= [];
gdjs._49885_479324Code.GDNewVideoObjects1= [];
gdjs._49885_479324Code.GDNewVideoObjects2= [];
gdjs._49885_479324Code.GDNewTextObjects1= [];
gdjs._49885_479324Code.GDNewTextObjects2= [];
gdjs._49885_479324Code.GDNewText2Objects1= [];
gdjs._49885_479324Code.GDNewText2Objects2= [];
gdjs._49885_479324Code.GDNewSprite6Objects1= [];
gdjs._49885_479324Code.GDNewSprite6Objects2= [];
gdjs._49885_479324Code.GDNewSprite7Objects1= [];
gdjs._49885_479324Code.GDNewSprite7Objects2= [];
gdjs._49885_479324Code.GDNewSprite11Objects1= [];
gdjs._49885_479324Code.GDNewSprite11Objects2= [];


gdjs._49885_479324Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewVideo"), gdjs._49885_479324Code.GDNewVideoObjects1);
{for(var i = 0, len = gdjs._49885_479324Code.GDNewVideoObjects1.length ;i < len;++i) {
    gdjs._49885_479324Code.GDNewVideoObjects1[i].play();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Return");
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "식물5", false);
}
}

}


};

gdjs._49885_479324Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._49885_479324Code.GDNewSpriteObjects1.length = 0;
gdjs._49885_479324Code.GDNewSpriteObjects2.length = 0;
gdjs._49885_479324Code.GDNewVideoObjects1.length = 0;
gdjs._49885_479324Code.GDNewVideoObjects2.length = 0;
gdjs._49885_479324Code.GDNewTextObjects1.length = 0;
gdjs._49885_479324Code.GDNewTextObjects2.length = 0;
gdjs._49885_479324Code.GDNewText2Objects1.length = 0;
gdjs._49885_479324Code.GDNewText2Objects2.length = 0;
gdjs._49885_479324Code.GDNewSprite6Objects1.length = 0;
gdjs._49885_479324Code.GDNewSprite6Objects2.length = 0;
gdjs._49885_479324Code.GDNewSprite7Objects1.length = 0;
gdjs._49885_479324Code.GDNewSprite7Objects2.length = 0;
gdjs._49885_479324Code.GDNewSprite11Objects1.length = 0;
gdjs._49885_479324Code.GDNewSprite11Objects2.length = 0;

gdjs._49885_479324Code.eventsList0(runtimeScene);
gdjs._49885_479324Code.GDNewSpriteObjects1.length = 0;
gdjs._49885_479324Code.GDNewSpriteObjects2.length = 0;
gdjs._49885_479324Code.GDNewVideoObjects1.length = 0;
gdjs._49885_479324Code.GDNewVideoObjects2.length = 0;
gdjs._49885_479324Code.GDNewTextObjects1.length = 0;
gdjs._49885_479324Code.GDNewTextObjects2.length = 0;
gdjs._49885_479324Code.GDNewText2Objects1.length = 0;
gdjs._49885_479324Code.GDNewText2Objects2.length = 0;
gdjs._49885_479324Code.GDNewSprite6Objects1.length = 0;
gdjs._49885_479324Code.GDNewSprite6Objects2.length = 0;
gdjs._49885_479324Code.GDNewSprite7Objects1.length = 0;
gdjs._49885_479324Code.GDNewSprite7Objects2.length = 0;
gdjs._49885_479324Code.GDNewSprite11Objects1.length = 0;
gdjs._49885_479324Code.GDNewSprite11Objects2.length = 0;


return;

}

gdjs['_49885_479324Code'] = gdjs._49885_479324Code;
