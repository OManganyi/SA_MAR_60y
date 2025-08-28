var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_RiskDifferenceofMAR19712076_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Risk Difference of MAR (1971-2076)<br />\
    <img src="styles/legend/RiskDifferenceofMAR19712076_1_0.png" /> Extremely Low<br />\
    <img src="styles/legend/RiskDifferenceofMAR19712076_1_1.png" /> Low<br />\
    <img src="styles/legend/RiskDifferenceofMAR19712076_1_2.png" /> Moderate<br />\
    <img src="styles/legend/RiskDifferenceofMAR19712076_1_3.png" /> High<br />\
    <img src="styles/legend/RiskDifferenceofMAR19712076_1_4.png" /> Extremely High<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/RiskDifferenceofMAR19712076_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [1831416.017387, -4141368.282585, 3667418.397795, -2526543.212269]
        })
    });
var lyr_2017_2076_2 = new ol.layer.Image({
        opacity: 1,
        
    title: '2017_2076<br />\
    <img src="styles/legend/2017_2076_2_0.png" /> Extremely Low<br />\
    <img src="styles/legend/2017_2076_2_1.png" /> Low<br />\
    <img src="styles/legend/2017_2076_2_2.png" /> Moderate<br />\
    <img src="styles/legend/2017_2076_2_3.png" /> High<br />\
    <img src="styles/legend/2017_2076_2_4.png" /> Extremely High<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/2017_2076_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [1831416.017387, -4141368.282585, 3667418.397795, -2526543.212269]
        })
    });
var lyr_1941_2000_3 = new ol.layer.Image({
        opacity: 1,
        
    title: '1941_2000<br />\
    <img src="styles/legend/1941_2000_3_0.png" /> Extremely Low<br />\
    <img src="styles/legend/1941_2000_3_1.png" /> Low<br />\
    <img src="styles/legend/1941_2000_3_2.png" /> Moderate<br />\
    <img src="styles/legend/1941_2000_3_3.png" /> High<br />\
    <img src="styles/legend/1941_2000_3_4.png" /> Extremely High<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/1941_2000_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [1831416.017387, -4141368.282585, 3667418.397795, -2526543.212269]
        })
    });
var lyr_MARDifference19412076_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'MAR Difference (1941-2076)<br />\
    <img src="styles/legend/MARDifference19412076_4_0.png" /> <= -50<br />\
    <img src="styles/legend/MARDifference19412076_4_1.png" /> -50 - -40<br />\
    <img src="styles/legend/MARDifference19412076_4_2.png" /> -40 - -30<br />\
    <img src="styles/legend/MARDifference19412076_4_3.png" /> -30 - -20<br />\
    <img src="styles/legend/MARDifference19412076_4_4.png" /> -20 - -10<br />\
    <img src="styles/legend/MARDifference19412076_4_5.png" /> -10 - 0<br />\
    <img src="styles/legend/MARDifference19412076_4_6.png" /> 0 - 10<br />\
    <img src="styles/legend/MARDifference19412076_4_7.png" /> 10 - 20<br />\
    <img src="styles/legend/MARDifference19412076_4_8.png" /> 20 - 30<br />\
    <img src="styles/legend/MARDifference19412076_4_9.png" /> > 30<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/MARDifference19412076_4.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [1831416.017387, -4141368.282585, 3667418.397795, -2526543.212269]
        })
    });
var lyr_20172076_5 = new ol.layer.Image({
        opacity: 1,
        
    title: '2017-2076<br />\
    <img src="styles/legend/20172076_5_0.png" /> <= 100<br />\
    <img src="styles/legend/20172076_5_1.png" /> 100 - 200<br />\
    <img src="styles/legend/20172076_5_2.png" /> 200 - 400<br />\
    <img src="styles/legend/20172076_5_3.png" /> 400 - 600<br />\
    <img src="styles/legend/20172076_5_4.png" /> 600 - 800<br />\
    <img src="styles/legend/20172076_5_5.png" /> 800 - 1000<br />\
    <img src="styles/legend/20172076_5_6.png" /> > 1000<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/20172076_5.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [1831416.017387, -4141368.282585, 3667418.935134, -2526543.207342]
        })
    });
var lyr_19412000_6 = new ol.layer.Image({
        opacity: 1,
        
    title: '1941-2000<br />\
    <img src="styles/legend/19412000_6_0.png" /> <= 100<br />\
    <img src="styles/legend/19412000_6_1.png" /> 100 - 200<br />\
    <img src="styles/legend/19412000_6_2.png" /> 200 - 400<br />\
    <img src="styles/legend/19412000_6_3.png" /> 400 - 600<br />\
    <img src="styles/legend/19412000_6_4.png" /> 600 - 800<br />\
    <img src="styles/legend/19412000_6_5.png" /> 800 - 1000<br />\
    <img src="styles/legend/19412000_6_6.png" /> > 1000<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/19412000_6.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [1831416.017387, -4141368.282585, 3667418.935134, -2526543.207342]
        })
    });
var format_Districtroads_7 = new ol.format.GeoJSON();
var features_Districtroads_7 = format_Districtroads_7.readFeatures(json_Districtroads_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Districtroads_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Districtroads_7.addFeatures(features_Districtroads_7);
var lyr_Districtroads_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Districtroads_7, 
                style: style_Districtroads_7,
                popuplayertitle: 'District roads',
                interactive: true,
                title: '<img src="styles/legend/Districtroads_7.png" /> District roads'
            });
var format_MinorMetrosProvincialroads_8 = new ol.format.GeoJSON();
var features_MinorMetrosProvincialroads_8 = format_MinorMetrosProvincialroads_8.readFeatures(json_MinorMetrosProvincialroads_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MinorMetrosProvincialroads_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MinorMetrosProvincialroads_8.addFeatures(features_MinorMetrosProvincialroads_8);
var lyr_MinorMetrosProvincialroads_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MinorMetrosProvincialroads_8, 
                style: style_MinorMetrosProvincialroads_8,
                popuplayertitle: 'Minor Metros & Provincial roads',
                interactive: true,
                title: '<img src="styles/legend/MinorMetrosProvincialroads_8.png" /> Minor Metros & Provincial roads'
            });
var format_MajorMetrosProvincialroads_9 = new ol.format.GeoJSON();
var features_MajorMetrosProvincialroads_9 = format_MajorMetrosProvincialroads_9.readFeatures(json_MajorMetrosProvincialroads_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MajorMetrosProvincialroads_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MajorMetrosProvincialroads_9.addFeatures(features_MajorMetrosProvincialroads_9);
var lyr_MajorMetrosProvincialroads_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MajorMetrosProvincialroads_9, 
                style: style_MajorMetrosProvincialroads_9,
                popuplayertitle: 'Major Metros & Provincial roads',
                interactive: true,
                title: '<img src="styles/legend/MajorMetrosProvincialroads_9.png" /> Major Metros & Provincial roads'
            });
var format_Nationalroads_10 = new ol.format.GeoJSON();
var features_Nationalroads_10 = format_Nationalroads_10.readFeatures(json_Nationalroads_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Nationalroads_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Nationalroads_10.addFeatures(features_Nationalroads_10);
var lyr_Nationalroads_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Nationalroads_10, 
                style: style_Nationalroads_10,
                popuplayertitle: 'National roads',
                interactive: true,
                title: '<img src="styles/legend/Nationalroads_10.png" /> National roads'
            });
var format_SAprovincialboundaries_11 = new ol.format.GeoJSON();
var features_SAprovincialboundaries_11 = format_SAprovincialboundaries_11.readFeatures(json_SAprovincialboundaries_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SAprovincialboundaries_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SAprovincialboundaries_11.addFeatures(features_SAprovincialboundaries_11);
var lyr_SAprovincialboundaries_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SAprovincialboundaries_11, 
                style: style_SAprovincialboundaries_11,
                popuplayertitle: 'SA provincial boundaries',
                interactive: true,
                title: '<img src="styles/legend/SAprovincialboundaries_11.png" /> SA provincial boundaries'
            });
var group_Roads = new ol.layer.Group({
                                layers: [lyr_Districtroads_7,lyr_MinorMetrosProvincialroads_8,lyr_MajorMetrosProvincialroads_9,lyr_Nationalroads_10,],
                                fold: 'close',
                                title: 'Roads'});
var group_Rainfall_MeanAnnualRainfallmm = new ol.layer.Group({
                                layers: [lyr_MARDifference19412076_4,lyr_20172076_5,lyr_19412000_6,],
                                fold: 'close',
                                title: 'Rainfall_MeanAnnualRainfall (mm)'});
var group_Risk_MeanAnnualRainfall = new ol.layer.Group({
                                layers: [lyr_RiskDifferenceofMAR19712076_1,lyr_2017_2076_2,lyr_1941_2000_3,],
                                fold: 'close',
                                title: 'Risk_MeanAnnualRainfall'});

lyr_OSMStandard_0.setVisible(true);lyr_RiskDifferenceofMAR19712076_1.setVisible(true);lyr_2017_2076_2.setVisible(true);lyr_1941_2000_3.setVisible(true);lyr_MARDifference19412076_4.setVisible(true);lyr_20172076_5.setVisible(true);lyr_19412000_6.setVisible(true);lyr_Districtroads_7.setVisible(true);lyr_MinorMetrosProvincialroads_8.setVisible(true);lyr_MajorMetrosProvincialroads_9.setVisible(true);lyr_Nationalroads_10.setVisible(true);lyr_SAprovincialboundaries_11.setVisible(true);
var layersList = [lyr_OSMStandard_0,group_Risk_MeanAnnualRainfall,group_Rainfall_MeanAnnualRainfallmm,group_Roads,lyr_SAprovincialboundaries_11];
lyr_Districtroads_7.set('fieldAliases', {'name': 'name', 'name_en': 'name_en', 'highway': 'highway', 'surface': 'surface', 'smoothness': 'smoothness', 'width': 'width', 'lanes': 'lanes', 'oneway': 'oneway', 'bridge': 'bridge', 'layer': 'layer', 'source': 'source', 'name_af': 'name_af', 'name_nr': 'name_nr', 'name_st': 'name_st', 'name_nso': 'name_nso', 'name_ssw': 'name_ssw', 'name_ts': 'name_ts', 'name_tn': 'name_tn', 'name_ve': 'name_ve', 'name_xh': 'name_xh', 'name_zu': 'name_zu', 'osm_id': 'osm_id', 'osm_type': 'osm_type', });
lyr_MinorMetrosProvincialroads_8.set('fieldAliases', {'name': 'name', 'name_en': 'name_en', 'highway': 'highway', 'surface': 'surface', 'smoothness': 'smoothness', 'width': 'width', 'lanes': 'lanes', 'oneway': 'oneway', 'bridge': 'bridge', 'layer': 'layer', 'source': 'source', 'name_af': 'name_af', 'name_nr': 'name_nr', 'name_st': 'name_st', 'name_nso': 'name_nso', 'name_ssw': 'name_ssw', 'name_ts': 'name_ts', 'name_tn': 'name_tn', 'name_ve': 'name_ve', 'name_xh': 'name_xh', 'name_zu': 'name_zu', 'osm_id': 'osm_id', 'osm_type': 'osm_type', });
lyr_MajorMetrosProvincialroads_9.set('fieldAliases', {'name': 'name', 'name_en': 'name_en', 'highway': 'highway', 'surface': 'surface', 'smoothness': 'smoothness', 'width': 'width', 'lanes': 'lanes', 'oneway': 'oneway', 'bridge': 'bridge', 'layer': 'layer', 'source': 'source', 'name_af': 'name_af', 'name_nr': 'name_nr', 'name_st': 'name_st', 'name_nso': 'name_nso', 'name_ssw': 'name_ssw', 'name_ts': 'name_ts', 'name_tn': 'name_tn', 'name_ve': 'name_ve', 'name_xh': 'name_xh', 'name_zu': 'name_zu', 'osm_id': 'osm_id', 'osm_type': 'osm_type', });
lyr_Nationalroads_10.set('fieldAliases', {'sde_sde_v1': 'sde_sde_v1', 'sde_sde__1': 'sde_sde__1', 'sde_sde__2': 'sde_sde__2', 'sde_sde__3': 'sde_sde__3', 'Road name': 'Road name', 'sde_sde__5': 'sde_sde__5', 'sde_sde__6': 'sde_sde__6', 'SE_Area_sh': 'SE_Area_sh', 'SE_Length_': 'SE_Length_', });
lyr_SAprovincialboundaries_11.set('fieldAliases', {'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'ADM1_EN': 'ADM1_EN', 'ADM1_PCODE': 'ADM1_PCODE', 'ADM1_REF': 'ADM1_REF', 'ADM1ALT1EN': 'ADM1ALT1EN', 'ADM1ALT2EN': 'ADM1ALT2EN', 'ADM0_EN': 'ADM0_EN', 'ADM0_PCODE': 'ADM0_PCODE', 'date': 'date', 'validOn': 'validOn', 'validTo': 'validTo', 'ADM1_ID': 'ADM1_ID', });
lyr_Districtroads_7.set('fieldImages', {'name': 'TextEdit', 'name_en': 'TextEdit', 'highway': 'TextEdit', 'surface': 'TextEdit', 'smoothness': 'TextEdit', 'width': 'TextEdit', 'lanes': 'TextEdit', 'oneway': 'TextEdit', 'bridge': 'TextEdit', 'layer': 'TextEdit', 'source': 'TextEdit', 'name_af': 'TextEdit', 'name_nr': 'TextEdit', 'name_st': 'TextEdit', 'name_nso': 'TextEdit', 'name_ssw': 'TextEdit', 'name_ts': 'TextEdit', 'name_tn': 'TextEdit', 'name_ve': 'TextEdit', 'name_xh': 'TextEdit', 'name_zu': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', });
lyr_MinorMetrosProvincialroads_8.set('fieldImages', {'name': 'TextEdit', 'name_en': 'TextEdit', 'highway': 'TextEdit', 'surface': 'TextEdit', 'smoothness': 'TextEdit', 'width': 'TextEdit', 'lanes': 'TextEdit', 'oneway': 'TextEdit', 'bridge': 'TextEdit', 'layer': 'TextEdit', 'source': 'TextEdit', 'name_af': 'TextEdit', 'name_nr': 'TextEdit', 'name_st': 'TextEdit', 'name_nso': 'TextEdit', 'name_ssw': 'TextEdit', 'name_ts': 'TextEdit', 'name_tn': 'TextEdit', 'name_ve': 'TextEdit', 'name_xh': 'TextEdit', 'name_zu': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', });
lyr_MajorMetrosProvincialroads_9.set('fieldImages', {'name': 'TextEdit', 'name_en': 'TextEdit', 'highway': 'TextEdit', 'surface': 'TextEdit', 'smoothness': 'TextEdit', 'width': 'TextEdit', 'lanes': 'TextEdit', 'oneway': 'TextEdit', 'bridge': 'TextEdit', 'layer': 'TextEdit', 'source': 'TextEdit', 'name_af': 'TextEdit', 'name_nr': 'TextEdit', 'name_st': 'TextEdit', 'name_nso': 'TextEdit', 'name_ssw': 'TextEdit', 'name_ts': 'TextEdit', 'name_tn': 'TextEdit', 'name_ve': 'TextEdit', 'name_xh': 'TextEdit', 'name_zu': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', });
lyr_Nationalroads_10.set('fieldImages', {'sde_sde_v1': 'TextEdit', 'sde_sde__1': 'TextEdit', 'sde_sde__2': 'TextEdit', 'sde_sde__3': 'TextEdit', 'Road name': '', 'sde_sde__5': 'TextEdit', 'sde_sde__6': 'Range', 'SE_Area_sh': 'TextEdit', 'SE_Length_': 'TextEdit', });
lyr_SAprovincialboundaries_11.set('fieldImages', {'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'ADM1_EN': 'TextEdit', 'ADM1_PCODE': 'TextEdit', 'ADM1_REF': 'TextEdit', 'ADM1ALT1EN': 'TextEdit', 'ADM1ALT2EN': 'TextEdit', 'ADM0_EN': 'TextEdit', 'ADM0_PCODE': 'TextEdit', 'date': 'DateTime', 'validOn': 'DateTime', 'validTo': 'DateTime', 'ADM1_ID': 'TextEdit', });
lyr_Districtroads_7.set('fieldLabels', {'name': 'inline label - visible with data', 'name_en': 'hidden field', 'highway': 'inline label - visible with data', 'surface': 'inline label - visible with data', 'smoothness': 'hidden field', 'width': 'hidden field', 'lanes': 'hidden field', 'oneway': 'hidden field', 'bridge': 'hidden field', 'layer': 'hidden field', 'source': 'hidden field', 'name_af': 'hidden field', 'name_nr': 'hidden field', 'name_st': 'hidden field', 'name_nso': 'hidden field', 'name_ssw': 'hidden field', 'name_ts': 'hidden field', 'name_tn': 'hidden field', 'name_ve': 'hidden field', 'name_xh': 'hidden field', 'name_zu': 'hidden field', 'osm_id': 'hidden field', 'osm_type': 'hidden field', });
lyr_MinorMetrosProvincialroads_8.set('fieldLabels', {'name': 'inline label - visible with data', 'name_en': 'hidden field', 'highway': 'inline label - visible with data', 'surface': 'inline label - visible with data', 'smoothness': 'hidden field', 'width': 'hidden field', 'lanes': 'hidden field', 'oneway': 'hidden field', 'bridge': 'hidden field', 'layer': 'hidden field', 'source': 'hidden field', 'name_af': 'hidden field', 'name_nr': 'hidden field', 'name_st': 'hidden field', 'name_nso': 'hidden field', 'name_ssw': 'hidden field', 'name_ts': 'hidden field', 'name_tn': 'hidden field', 'name_ve': 'hidden field', 'name_xh': 'hidden field', 'name_zu': 'hidden field', 'osm_id': 'hidden field', 'osm_type': 'hidden field', });
lyr_MajorMetrosProvincialroads_9.set('fieldLabels', {'name': 'inline label - visible with data', 'name_en': 'hidden field', 'highway': 'inline label - visible with data', 'surface': 'inline label - visible with data', 'smoothness': 'hidden field', 'width': 'hidden field', 'lanes': 'hidden field', 'oneway': 'hidden field', 'bridge': 'hidden field', 'layer': 'hidden field', 'source': 'hidden field', 'name_af': 'hidden field', 'name_nr': 'hidden field', 'name_st': 'hidden field', 'name_nso': 'hidden field', 'name_ssw': 'hidden field', 'name_ts': 'hidden field', 'name_tn': 'hidden field', 'name_ve': 'hidden field', 'name_xh': 'hidden field', 'name_zu': 'hidden field', 'osm_id': 'hidden field', 'osm_type': 'hidden field', });
lyr_Nationalroads_10.set('fieldLabels', {'sde_sde_v1': 'hidden field', 'sde_sde__1': 'hidden field', 'sde_sde__2': 'hidden field', 'sde_sde__3': 'hidden field', 'Road name': 'inline label - visible with data', 'sde_sde__5': 'hidden field', 'sde_sde__6': 'hidden field', 'SE_Area_sh': 'hidden field', 'SE_Length_': 'hidden field', });
lyr_SAprovincialboundaries_11.set('fieldLabels', {'Shape_Leng': 'hidden field', 'Shape_Area': 'hidden field', 'ADM1_EN': 'hidden field', 'ADM1_PCODE': 'hidden field', 'ADM1_REF': 'hidden field', 'ADM1ALT1EN': 'hidden field', 'ADM1ALT2EN': 'hidden field', 'ADM0_EN': 'hidden field', 'ADM0_PCODE': 'hidden field', 'date': 'hidden field', 'validOn': 'hidden field', 'validTo': 'hidden field', 'ADM1_ID': 'hidden field', });
lyr_SAprovincialboundaries_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});