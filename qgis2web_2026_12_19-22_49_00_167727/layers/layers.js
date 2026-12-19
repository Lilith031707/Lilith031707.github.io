var wms_layers = [];

var format__0 = new ol.format.GeoJSON();
var features__0 = format__0.readFeatures(json__0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__0.addFeatures(features__0);
var lyr__0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__0, 
                style: style__0,
                popuplayertitle: '人口密度',
                interactive: true,
    title: '人口密度<br />\
    <img src="styles/legend/_0_0.png" /> 0 - 1500<br />\
    <img src="styles/legend/_0_1.png" /> 1500 - 3000<br />\
    <img src="styles/legend/_0_2.png" /> 3000 - 4500<br />\
    <img src="styles/legend/_0_3.png" /> 4500 - 6000<br />\
    <img src="styles/legend/_0_4.png" /> 6000 - 7500<br />\
    <img src="styles/legend/_0_5.png" /> >7500<br />' });

lyr__0.setVisible(true);
var layersList = [lyr__0];
lyr__0.set('fieldAliases', {'fid': 'fid', 'BoroCode': 'BoroCode', 'BoroName': 'BoroName', 'CountyFIPS': 'CountyFIPS', 'NTACode': 'NTACode', 'NTAName': 'NTAName', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'Population': 'Population', 'Density': 'Density', });
lyr__0.set('fieldImages', {'fid': 'TextEdit', 'BoroCode': 'Range', 'BoroName': 'TextEdit', 'CountyFIPS': 'TextEdit', 'NTACode': 'TextEdit', 'NTAName': 'TextEdit', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'Population': 'Range', 'Density': 'TextEdit', });
lyr__0.set('fieldLabels', {'fid': 'hidden field', 'BoroCode': 'no label', 'BoroName': 'hidden field', 'CountyFIPS': 'inline label - visible with data', 'NTACode': 'inline label - visible with data', 'NTAName': 'inline label - visible with data', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'Population': 'no label', 'Density': 'header label - always visible', });
lyr__0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});