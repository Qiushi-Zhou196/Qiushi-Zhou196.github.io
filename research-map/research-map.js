// research-map: draws the map that build.py lays out. build.py puts the data and the styles into this
// file (the two placeholders below) and writes the result to site/research-map.js.
// Each theme is a bubble and each paper a dot (filled: published; hollow: working paper). Pointing at a
// dot shows its title and the papers it is linked to; clicking it opens a card. Clicking a bubble or a
// theme name shows only that theme. Map / Timeline switches the view. With layout: overlap the bubbles
// are overlapping circles, and a paper in two themes sits where they overlap. With timeline: beside, a
// wide box shows the map and the timeline side by side, and what you point at shows in both. A narrow screen (a phone) gets the
// same map turned on its side: themes stacked down the page, years running down the timeline.
(function () {
  var D = {"owner":"Zhou, Q.","style":"bubbles","layouts":{"wide":{"W":600,"H":270,"Ht":270,"map":[[239.0,71.8],[319.6,183.6],[259.4,75.4],[224.1,89.0],[381.1,85.3],[307.2,201.1],[215.8,67.5],[366.1,69.0],[375.6,106.6],[306.2,160.2],[328.6,162.3],[297.9,181.6],[394.6,66.9],[245.2,92.4],[360.6,90.7]],"time":[[550.5,51.3],[387.7,192.7],[445.1,51.3],[387.7,51.3],[320.8,122.0],[272.9,192.7],[330.3,51.3],[339.8,122.0],[215.4,122.0],[215.4,192.7],[158.0,192.7],[445.1,192.7],[502.6,122.0],[569.5,51.3],[560.0,122.0]],"ghost":[],"labels":[{"x":229.1,"y":22.3,"size":14.3,"lines":["Spatial planning"],"w":128,"anchor":"middle"},{"x":387.0,"y":23.4,"size":14.3,"lines":["Biodiversity"],"w":96,"anchor":"middle"},{"x":309.2,"y":249.1,"size":14.3,"lines":["Cropland use"],"w":96,"anchor":"middle"}],"halos":[{"x":229.1,"y":76.6,"r":46.3},{"x":387.0,"y":77.7,"r":46.3},{"x":309.2,"y":186.5,"r":46.3}],"axis":{"left":158,"right":40,"top":8,"lane":70.7,"y0":2019,"y1":2026}},"tall":{"W":320,"H":307,"Ht":274,"map":[[132.4,81.1],[233.5,143.1],[121.6,100.5],[99.4,100.9],[120.2,208.3],[232.0,165.1],[120.1,62.1],[103.3,222.4],[141.0,217.4],[211.6,174.6],[193.5,163.7],[213.5,152.1],[107.1,244.5],[109.5,80.4],[124.2,231.1]],"time":[[79.5,250.5],[269.0,169.5],[89.0,196.5],[89.0,169.5],[169.5,142.5],[269.0,115.5],[89.0,142.5],[188.5,142.5],[179.0,88.5],[269.0,88.5],[269.0,61.5],[269.0,196.5],[179.0,223.5],[98.5,250.5],[179.0,250.5]],"ghost":[],"labels":[{"x":113.9,"y":22.3,"size":14.3,"lines":["Spatial planning"],"w":128,"anchor":"middle"},{"x":115.0,"y":297.0,"size":14.3,"lines":["Biodiversity"],"w":96,"anchor":"middle"},{"x":266.1,"y":85.9,"size":14.3,"lines":["Cropland","use"],"w":64,"anchor":"end"}],"halos":[{"x":113.9,"y":76.6,"r":46.3},{"x":115.0,"y":234.5,"r":46.3},{"x":223.8,"y":156.7,"r":46.3}],"axis":{"tall":true,"left":44,"top":48,"colw":90.0,"y0":2019,"y1":2026,"names":[["Spatial","planning"],["Biodiversity"],["Cropland use"]],"fs":11.7,"off":[0,0,0],"years":[[2019,61.5],[2020,88.5],[2021,115.5],[2022,142.5],[2023,169.5],[2024,196.5],[2025,223.5],[2026,250.5]]}},"beside":{"map":{"W":297,"H":259,"map":[[87.5,71.8],[168.1,183.6],[107.9,75.4],[72.6,89.0],[229.6,85.3],[155.8,201.1],[64.2,67.5],[214.6,69.0],[224.1,106.6],[154.8,160.2],[177.1,162.3],[146.4,181.6],[243.1,66.9],[93.8,92.4],[209.1,90.7]],"labels":[{"x":77.6,"y":22.3,"size":14.3,"lines":["Spatial planning"],"w":128,"anchor":"middle"},{"x":235.5,"y":23.4,"size":14.3,"lines":["Biodiversity"],"w":96,"anchor":"middle"},{"x":157.7,"y":249.1,"size":14.3,"lines":["Cropland use"],"w":96,"anchor":"middle"}],"halos":[{"x":77.6,"y":76.6,"r":46.3},{"x":235.5,"y":77.7,"r":46.3},{"x":157.7,"y":186.5,"r":46.3}]},"time":{"W":412,"H":259,"time":[[398.0,40.0],[295.1,183.5],[329.4,49.5],[295.1,49.5],[260.9,107.0],[226.6,183.5],[260.9,49.5],[260.9,126.0],[192.3,116.5],[192.3,183.5],[158.0,183.5],[329.4,183.5],[363.7,116.5],[398.0,59.0],[398.0,116.5]],"ghost":[],"axis":{"left":158,"right":14,"top":8,"lane":67.0,"y0":2019,"y1":2026}}}},"themes":[{"id":"spatial-planning","name":"Spatial planning","color":"#24618a"},{"id":"biodiversity","name":"Biodiversity","color":"#087564"},{"id":"cropland-use","name":"Cropland use","color":"#aa5421"}],"papers":[{"t":"Spatiotemporal optimization and multi-scenario simulation of rural homestead land in Zhejiang Province toward carbon neutrality","h":"Rural homesteads and carbon neutrality","a":["Wang T.","Ruan Z.","Yue, W.*","Zhou, Q."],"v":"Chinese Science Bulletin (in proof)","y":"2026","w":false,"u":"","s":"","ab":"","f":"","th":0},{"t":"Recultivation of abandoned cropland in China: Spatial patterns and determinants","h":"Recultivation in China","a":["Zeng, Y.","Yue, W.*","Liu, Y.","Zhou, Q."],"v":"Land Use Policy","y":"2023","w":false,"u":"https://doi.org/10.1016/j.landusepol.2026.108427","s":"","ab":"The recultivation of abandoned cropland is critical for promoting agricultural production and achieving food security. However, the optimal utilization of abandoned cropland remains hindered by limited insights into the spatiotemporal dynamics and underlying determinants of recultivation. This study analyzed the spatial patterns of recultivated cropland in China from 2001 to 2021 based on a coupled spatiotemporal change classification framework (CSTCC), and explored their underlying drivers using a geographical detection model \u2026","f":"","th":2},{"t":"Spatial assessment of settlement consolidation potential: insights from Zhejiang Province, China","h":"Settlement consolidation","a":["Zhou, Q.","Yue, W.*","Li, M.","Hu, H.","Zhang, L."],"v":"Humanities and Social Sciences Communications","y":"2024","w":false,"u":"https://doi.org/10.1057/s41599-025-04874-0","s":"","ab":"Global food security is increasingly threatened by cropland loss and rising food demand, necessitating policy interventions such as settlement consolidation. However, scaling up local consolidation practices requires large-scale assessments of consolidation potential to effectively coordinate interventions for localized implementation. Here, we evaluate settlement consolidation potential across rural land systems in Zhejiang Province, by leveraging machine learning models fed with reference data from completed consolidation projects and associated explanatory variables. This \u2026","f":"","th":0},{"t":"A Zoning Framework for Municipal Territorial Spatial Planning: Integrating Economic development and ecological conservation","h":"Municipal zoning","a":["Zeng, Y.","Yue, W.*","Zhou, Q.","Su, L."],"v":"Planners","y":"2023","w":false,"u":"https://kns.cnki.net/kcms2/article/abstract?v=W-7rRGyEu1sfJ_B3Gm196fhB2Z22UwLLa0faH1nGLJsau0xPqc_YQeX2IRvkPVwZjQ-Ar9RKa4MvVHzl1Z1JuhoVrYl5r-dR7XUs-ok0KyBbqyR7QLvm0gtPBG1vQdRmqxMsnKKXyPmlOCpMnuLzIBxWnFmkyRUqzLaGcm_u3F02W9pkf0CV-w==&uniplatform=NZKPT&language=CHS","s":"","ab":"\u9996\u5148\uff0c\u91c7\u7528\u6f14\u7ece\u5f52\u7eb3\u6cd5\u7cfb\u7edf\u68b3\u7406\u5e02\u7ea7\u56fd\u571f\u7a7a\u95f4\u89c4\u5212\u5206\u533a\u7684\u5b9a\u4f4d\uff0c\u660e\u786e\u89c4\u5212\u5206\u533a\u662f\u56fd\u571f\u7a7a\u95f4\u7528\u9014\u7ba1\u5236\u5236\u5ea6\u548c\u4e3b\u4f53\u529f\u80fd\u533a\u6218\u7565\u5b9e\u65bd\u7684\u91cd\u8981\u652f\u6491\uff0c\u4e5f\u662f\u5176\u4ed6\u4e13\u9879\u89c4\u5212\u5206\u533a\u5b9e\u65bd\u7684\u57fa\u672c\u4f9d\u636e\uff1b\u5176\u6b21\uff0c\u63d0\u51fa\u4ee5\u81ea\u7136\u8d44\u6e90\u7980\u8d4b\u3001\u8d44\u6e90\u5f00\u53d1\u6f5c\u5728\u4ef7\u503c\u7684\u6bd4\u8f83\u4f18\u52bf\u548c\u533a\u57df\u53d1\u5c55\u9700\u6c42\u4e3a\u6838\u5fc3\u8bc6\u522b\u56fd\u571f\u7a7a\u95f4\u4e3b\u5bfc\u529f\u80fd\uff0c\u5f00\u5c55\u4ee5\u4e3b\u5bfc\u529f\u80fd\u4e3a\u4f9d\u636e\u7684\u7a7a\u95f4\u5206\u533a\uff1b\u6700\u540e\uff0c\u4ee5\u5c71\u897f\u7701\u6714\u5dde\u5e02\u4e3a\u6848\u4f8b\uff0c\u4ee5\u56fd\u571f\u7a7a\u95f4\u5229\u7528\u73b0\u72b6\u3001\u201c\u53cc\u8bc4\u4ef7\u201d\u548c\u7701\u7ea7\u4e3b\u4f53\u529f\u80fd\u533a\u89c4\u5212\u4e3a\u652f\u6491\uff0c\u7ed3\u5408\u5730\u65b9\u81ea\u7136\u8d44\u6e90\u7980\u8d4b\u7279\u70b9\uff0c\u7edf\u7b79\u5f00\u53d1\u4e0e\u4fdd\u62a4\u9700\u6c42\uff0c\u63d0\u51fa\u4e86\u751f\u6001\u4fdd\u62a4\u533a\u3001\u751f\u6001\u63a7\u5236\u533a\u3001\u519c\u7530\u4fdd\u62a4\u533a\u3001\u4e61\u6751\u53d1\u5c55\u533a\u3001\u57ce\u9547\u53d1\u5c55\u533a\u548c\u77ff\u4ea7\u80fd\u6e90\u53d1\u5c55\u533a\u7684\u89c4\u5212\u5206\u533a\u65b9\u6848\uff0c\u5e76\u63d0\u51fa\u9488\u5bf9\u6027\u3001\u5dee\u5f02\u5316\u7684\u7ba1\u63a7\u5efa\u8bae\uff0c\u4ee5\u671f\u4e3a\u5730\u65b9\u5b9e\u73b0\u9ad8\u6c34\u5e73\u4fdd\u62a4\u3001\u9ad8\u6548\u7387\u5f00\u53d1\u4e0e\u9ad8\u6548\u80fd\u6cbb\u7406\u63d0\u4f9b\u53c2\u8003\u3002","f":"","th":0},{"t":"Relocating built-up land for biodiversity conservation in an uncertain future","h":"Relocation for biodiversity","a":["Yue, W.","Zhou, Q.","Li, M.*","van Vliet, J."],"v":"Journal of Environmental Management","y":"2022","w":false,"u":"https://doi.org/10.1016/j.jenvman.2023.118706","s":"","ab":"Land use changes associated with habitat loss, fragmentation, and degradation exert profoundly detrimental impacts on biodiversity conservation. Urban development is one of the prevailing anthropogenic disturbances to wildlife habitat, because these developments are often considered permanent and irreversible. As a result, the potential benefits of built-up land relocation for biodiversity conservation have remained largely unexplored in environmental management practices. Here, we analyze recent built-up land relocation in Shanghai and explore \u2026","f":"","th":1},{"t":"Cropland abandonment in China: Patterns, drivers, and implications for food security","h":"Cropland abandonment","a":["Guo, A.","Yue, W.*","Yang, J.","Xue, B.","Li, M.","He, T.","Zhang, M.","Jin, X.","Zhou, Q."],"v":"Journal of Cleaner Production","y":"2021","w":false,"u":"https://doi.org/10.1016/j.jclepro.2023.138154","s":"","ab":"Grasping cropland abandonment patterns in China can help protect croplands, thereby ensuring the perpetuation of nationwide food security. However, the pattern of long-term cropland abandonment at the national scale remains limited. Here, we investigate the spatiotemporal patterns and drivers of cropland abandonment across China during 1990\u20132019 by integrating continuous long-term series of land cover, natural factors, and socioeconomic data. We find that the mean abandoned cropland area is 2.34 \u00d7 \u2026","f":"","th":2},{"t":"Spatial variation of land take per person among Main Functional Zones in China","h":"Land take per capita","a":["Yue, W.","Zhou, Q.","Li, M.","Zhang, X.*"],"v":"City Planning Review","y":"2022","w":false,"u":"https://link.cnki.net/urlid/11.2378.tu.20230407.1605.002","s":"","ab":"\u4f5c\u4e3a\u56fd\u571f\u7a7a\u95f4\u6cbb\u7406\u7684\u57fa\u7840\u6027\u5236\u5ea6\uff0c\u4e3b\u4f53\u529f\u80fd\u533a\u6218\u7565\u5bf9\u4e8e\u56fd\u571f\u7a7a\u95f4\u5f00\u53d1\u4fdd\u62a4\u79e9\u5e8f\u5177\u6709\u91cd\u8981\u7684\u89c4\u8303\u4e0e\u5f15\u5bfc\u4f5c\u7528\u3002\u5efa\u8bbe\u7528\u5730\u5f3a\u5ea6\u662f\u5efa\u8bbe\u7528\u5730\u7ba1\u7406\u7684\u91cd\u8981\u7ef4\u5ea6\uff0c\u5206\u6790\u4e0d\u540c\u4e3b\u4f53\u529f\u80fd\u533a\u7684\u5efa\u8bbe\u7528\u5730\u5f3a\u5ea6\u53d8\u5316\uff0c\u6709\u52a9\u4e8e\u6df1\u5316\u4e3b\u4f53\u529f\u80fd\u533a\u6218\u7565\u6548\u5e94\u7684\u7406\u8bba\u8ba4\u77e5\uff0c\u540c\u65f6\u4e3a\u540e\u7eed\u89c4\u5212\u5b9e\u65bd\u63d0\u4f9b\u65b9\u5411\u5f15\u5bfc\u3002\u57fa\u4e8e\u4e2d\u56fd2000-2020\u5e74\u4eba\u53e3\u666e\u67e5\u3001\u5efa\u8bbe\u7528\u5730\u5206\u5e03\u6570\u636e\uff0c\u5206\u6790\u5168\u56fd\u5404\u53bf\u533a\u5efa\u8bbe\u7528\u5730\u5f3a\u5ea6\u53d8\u5316\uff0c\u8bc6\u522b\u9762\u5411\u4e3b\u4f53\u529f\u80fd\u5206\u533a\u7684\u5efa\u8bbe\u7528\u5730\u5229\u7528\u6a21\u5f0f\u4e0e\u65f6\u7a7a\u6f14\u53d8\u7279\u5f81\uff0c\u5e76\u63a2\u7a76\u4eba\u53e3\u89c4\u6a21\u4e0e\u5229\u7528\u5f3a\u5ea6\u53d8\u5316\u5bf9\u4e8e\u5efa\u8bbe\u7528\u5730\u6269\u5f20\u7684\u89e3\u91ca\u7a0b\u5ea6\u3002\u7814\u7a76\u53d1\u73b0\uff1a\u9996\u5148\uff0c2000-2020\u5e74\u95f4\uff0c\u57ce\u5e02\u5316\u5730\u533a\u5efa\u8bbe\u7528\u5730\u5f3a\u5ea6\u6709\u6240\u4e0a\u5347\uff0c\u800c\u9650\u5236\u5f00\u53d1\u533a\u5efa\u8bbe\u7528\u5730\u5f3a\u5ea6\u663e\u8457\u4e0b\u964d\uff1b\u5176\u6b21\uff0c\u201c\u4eba\u53e3\u6536\u7f29-\u7528\u5730\u5f3a\u5ea6\u4e0b\u964d\u201d\u662f\u5168\u56fd\u5360\u6bd4\u6700\u9ad8\u7684\u5efa\u8bbe\u7528\u5730\u5229\u7528\u6a21\u5f0f\uff0c\u57ce\u5e02\u5316\u5730\u533a\u4e0e\u9650\u5236\u5f00\u53d1\u533a\u5efa\u8bbe\u7528\u5730\u5229\u7528\u6a21\u5f0f\u5448\u73b0\u5dee\u5f02\u5316\u7279\u5f81\uff1b\u6700\u540e\uff0c\u5efa\u8bbe\u7528\u5730\u5f3a\u5ea6\u53d8\u5316\u662f\u5efa\u8bbe\u7528\u5730\u6269\u5f20\u7684\u4e3b\u5bfc\u6027\u56e0\u7d20\uff0c\u7528\u5730\u5f3a\u5ea6\u53d8\u5316\u57282000-2010\u30012010-2020\u5e74\u89e3\u91ca\u4e86\u5168\u56fd88.18%\u4e0e94.81%\u7684\u5efa\u8bbe\u7528\u5730\u6269\u5f20\uff0c\u9650\u5236\u5f00\u53d1\u533a\u4e2d\u7528\u5730\u5f3a\u5ea6\u53d8\u5316\u5bf9\u5efa\u8bbe\u7528\u5730\u6269\u5f20\u89e3\u91ca\u5ea6\u968f\u65f6\u95f4\u52a0\u5f3a\uff0c\u57ce\u5e02\u5316\u5730\u533a\u5219\u6709\u6240\u51cf\u5f31\u3002\u672c\u6587\u5bf9\u4e0d\u540c\u4e3b\u4f53\u529f\u80fd\u533a\u4e0b\u5efa\u8bbe\u7528\u5730\u5f3a\u5ea6\u8fdb\u884c\u4e86\u53ca\u65f6\u3001\u7cfb\u7edf\u8bc4\u4f30\uff0c\u4e5f\u4e3a\u63a8\u52a8\u4e3b\u4f53\u529f\u80fd\u533a\u6218\u7565\u4f18\u5316\u63d0\u4f9b\u653f\u7b56\u53c2\u8003\u3002","f":"","th":0},{"t":"An assessment of the Ecological Conservation Redline: Unlocking priority areas for conservation","h":"Conservation redlines","a":["Yue, W.","Feng, B.","Zhou, Q.","Xu, R.","Li, M.*"],"v":"Journal of Environmental Planning and Management","y":"2022","w":false,"u":"https://doi.org/10.1080/09640568.2022.2145939","s":"","ab":"Protected areas (PAs) are established to conserve wildlife habitats and biodiversity. To this end, the Chinese central government has initiated a pioneering environmental planning and management policy known as the Ecological Conservation Redline (ECR). While the ecological benefits of ECR policy have been extensively evaluated, spatially explicit assessment of the ECR remains understudied. Here, we propose an element-function-structure framework for assessing the concurrence of ECR areas and ecological conservation hotspots \u2026","f":"","th":1},{"t":"Which impacts more seriously on natural habitat loss and degradation? Cropland expansion or urban expansion?","h":"Habitat loss from expansion","a":["Tang, L.","Ke, X.*","Chen, Y.","Wang, L.","Zhou, Q.","Zheng, W.","Xiao, B."],"v":"Land Degradation & Development","y":"2020","w":false,"u":"https://doi.org/10.1002/ldr.3768","s":"","ab":"Natural habitat plays an important role in maintaining biodiversity. Both cropland expansion and urban expansion have an influence on natural habitat. However, it is not clear which one impacts more seriously on both the quantity and quality of natural habitat. This study compared the impacts of cropland expansion on the quantity and quality of natural habitat in China between 2000 and 2015 with the impacts of urban expansion. Map algebra \u2026","f":"","th":1},{"t":"Projecting future impacts of cropland reclamation policies on carbon storage","h":"Cropland and carbon storage","a":["Tang, L.","Ke, X.*","Zhou, Q.","Wang, L.","Koomen, E."],"v":"Ecological Indicators","y":"2020","w":false,"u":"https://doi.org/10.1016/j.ecolind.2020.106835","s":"","ab":"Cropland reclamation policies result in carbon storage loss by the conversion of natural land. However, the future impacts of cropland reclamation policies (CRP) on carbon storage have seldom been explored. Taking Hubei, China as study area, this study assesses the impacts of cropland reclamation policies before and after optimization on carbon storage from 2010 to 2030. The LAND System Cellular Automata model for Potential Effects (LANDSCAPE) was used to simulate \u2026","f":"","th":2},{"t":"Spatial impact of cropland supplement policy on regional ecosystem services under urban expansion circumstance: a case study of Hubei Province, China","h":"Cropland policy and ecosystem services","a":["Ke, X.","Zhou, Q.","Zuo, C.*","Tang, L.","Turner, A."],"v":"Journal of Land Use Science","y":"2019","w":false,"u":"https://doi.org/10.1080/1747423X.2020.1817166","s":"","ab":"The Cropland Supplement Policy (CSP) helps maintain the total area of cropland in China as urban areas expand, but can result in environmental degradation as areas of more natural habitat are turned into cropland. Current and future impacts of the CSP are explored under different land-use change scenarios by comparing the differences in ecosystem services value (ESV) at province level. Scenario-based simulation results suggest that in Hubei province, the CSP \u2026","f":"","th":2},{"t":"Crop diversity and cropland abandonment","h":"","a":[],"v":"Working paper","y":"2024","w":true,"u":"","s":"","ab":"","f":"","th":2},{"t":"Conservation leakage in China","h":"","a":[],"v":"Working paper","y":"2025","w":true,"u":"","s":"","ab":"","f":"","th":1},{"t":"Urban renewal priority mapping","h":"","a":[],"v":"Working paper","y":"2026","w":true,"u":"","s":"","ab":"","f":"","th":0},{"t":"Biodiversity effects of forest\u2013cropland relocation","h":"","a":[],"v":"Working paper","y":"2026","w":true,"u":"","s":"","ab":"","f":"","th":1}],"links":[[0,2,0.2,"Rural settlements in Zhejiang"],[0,9,0.2,"Land use and carbon"],[1,5,0.2,"Abandonment and recultivation"],[1,11,0.2,"Abandonment and recultivation"],[2,4,0.2,"Relocating built-up land"],[2,6,0.2,"Built-up land use"],[2,13,0.2,"Redevelopment priorities"],[3,6,0.2,"Spatial zoning"],[3,7,0.2,"Conservation priorities"],[4,7,0.2,"Biodiversity conservation"],[4,8,0.2,"Built-up land and habitat"],[4,12,0.2,"Spatial shifts in land use"],[4,14,0.2,"Land relocation and biodiversity"],[5,10,0.2,"Maintaining cropland for food production"],[5,11,0.2,"Cropland abandonment"],[6,13,0.2,"Urban land use"],[7,12,0.2,"Effects of conservation policies"],[8,9,0.2,"Ecological effects of cropland expansion"],[8,10,0.2,"Urban and cropland expansion"],[8,14,0.2,"Cropland change and habitat"],[9,10,0.2,"Cropland compensation policies"],[10,14,0.2,"Ecological effects of cropland redistribution"]]}, CSS = "/* research-map styles. Everything sits under .rmap, so the map keeps its look on any page and leaves\n   the page alone. Change the colors here; theme colors are in themes.yaml. */\n.rmap { --rmap-ink: #3d4950; --rmap-muted: #636d73; --rmap-title: #0b4f6c; --rmap-link: #137595;\n  --rmap-line: rgba(11, 79, 108, .10); --rmap-mat: #e5eef2;\n  position: relative; margin: 6px 0 12px; color: var(--rmap-ink); line-height: 1.6; }\n.rmap *, .rmap *::before, .rmap *::after { box-sizing: border-box; }\n.rmap a { color: var(--rmap-link); text-decoration: none; }\n.rmap a:hover { text-decoration: underline; }\n.rmap-wrap { position: relative; }\n.rmap-row { position: relative; display: flex; align-items: center; gap: 28px; }  /* timeline: beside */\n.rmap-row > .rmap-wrap { min-width: 0; }\n.rmap-svg { width: 100%; height: auto; display: block; overflow: visible; margin: 0 auto; }\n.rmap-key { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 18px; color: var(--rmap-muted); font-size: 13px; margin: 6px 0 0; }\n.rmap-views a.rmap-on { color: var(--rmap-ink); font-weight: 600; }\n.rmap-key .rmap-dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: var(--rmap-muted); border: 2px solid var(--rmap-muted); margin: 0 4px -1px 10px; }\n.rmap-key .rmap-dot:first-child { margin-left: 0; }\n.rmap-key .rmap-dot.rmap-hollow { background: #fff; }\n.rmap-link { stroke: #9aa9b1; stroke-opacity: 0; fill: none; transition: stroke-opacity .2s; }\n.rmap-node { cursor: pointer; transition: opacity .2s; outline: none; }\n.rmap-node circle { stroke-width: 2.4; transition: transform .18s ease-out; }\n.rmap-node.rmap-hot circle { transform: scale(1.6); }\n.rmap-node:focus-visible circle { stroke-width: 4; }\n.rmap-label { font-size: 13.5px; font-weight: 600; text-anchor: middle; paint-order: stroke; stroke: #fff; stroke-width: 5px; stroke-linejoin: round; transition: opacity .4s; cursor: pointer; }\n.rmap-label:hover { text-decoration: underline; text-underline-offset: 3px; }\n.rmap-halo { fill-opacity: .09; cursor: pointer; transition: fill-opacity .2s, opacity .4s; }\n.rmap-halo:hover { fill-opacity: .17; }\n.rmap-halo { stroke-opacity: 0; }\n/* layout: overlap: each circle drawn with a thin edge, so the overlaps read */\n.rmap-venn .rmap-halo { fill-opacity: .1; stroke-opacity: .35; stroke-width: 1.2; }\n.rmap-venn .rmap-halo:hover { fill-opacity: .17; }\n/* the year a published paper first came out (posted:), shown on the timeline while you point at it */\n.rmap-ghost { pointer-events: none; }\n.rmap-ghost path { fill: none; stroke-width: 1.8; stroke-opacity: .8; }\n.rmap-ghost circle { fill: #fff; stroke-width: 2.4; stroke-dasharray: 3 2.4; }\n.rmap-band { fill: none; stroke: #c3cdd2; stroke-opacity: .7; stroke-linecap: round; pointer-events: none; }\n.rmap-bands { transition: opacity .4s; }\n.rmap-hover { font-size: 12.5px; fill: var(--rmap-ink); paint-order: stroke; stroke: #fff; stroke-width: 4px; stroke-linejoin: round; pointer-events: none; }\n.rmap-axis { opacity: 0; transition: opacity .4s; pointer-events: none; }\n.rmap-axis line { stroke: var(--rmap-line); }\n.rmap-axis .rmap-lane { font-size: 12.5px; font-weight: 600; text-anchor: end; dominant-baseline: middle; }\n.rmap-axis .rmap-year { font-size: 12px; fill: var(--rmap-muted); text-anchor: middle; }\n.rmap-axis .rmap-lane-top { text-anchor: middle; dominant-baseline: auto; font-size: 12.5px; }\n.rmap-axis .rmap-year-side { text-anchor: end; }\n/* pointing at a dot, or showing one theme, dims the rest */\n.rmap-svg.rmap-dim .rmap-bands { opacity: .25; }\n.rmap-svg.rmap-dim .rmap-halo { opacity: .5; }\n.rmap-svg.rmap-dim .rmap-node { opacity: .2; }\n.rmap-svg.rmap-dim .rmap-node.rmap-on { opacity: 1; }\n.rmap-svg.rmap-dim .rmap-link.rmap-on { stroke-opacity: .85; stroke: #56656d; }\n.rmap-svg.rmap-dim .rmap-label { opacity: .35; }\n.rmap-svg.rmap-dim .rmap-label.rmap-on { opacity: 1; }\n/* the timeline hides the bubbles, bands and theme names */\n.rmap-svg.rmap-time .rmap-halos, .rmap-svg.rmap-time .rmap-bands { opacity: 0; pointer-events: none; }\n.rmap-svg.rmap-time .rmap-axis { opacity: 1; }\n.rmap-svg.rmap-time .rmap-label, .rmap-svg.rmap-time.rmap-dim .rmap-label { opacity: 0; pointer-events: none; }\n/* the card */\n.rmap-pop { position: absolute; z-index: 5; width: 540px; max-width: 100%; background: rgba(255,255,255,.78);\n  -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px); border: 1px solid #d3dee3; border-radius: 8px;\n  box-shadow: 0 8px 28px rgba(11, 79, 108, .16); padding: 20px 22px 16px; font-size: 15px; line-height: 1.6; }\n.rmap-pop[hidden] { display: none; }\n.rmap-pop .rmap-x { position: absolute; top: 6px; right: 8px; border: 0; background: none; font-size: 24px; line-height: 1; color: var(--rmap-muted); cursor: pointer; padding: 4px; }\n.rmap-pop .rmap-head { display: grid; grid-template-columns: 180px 1fr; gap: 18px; align-items: start; padding-right: 14px; }\n.rmap-pop .rmap-head:not(:has(img)) { grid-template-columns: 1fr; }\n.rmap-pop img { width: 180px; height: 180px; object-fit: contain; background: var(--rmap-mat); border-radius: 4px; }\n.rmap-pop .rmap-tag { display: block; font-size: 13px; margin-bottom: 2px; font-weight: 600; }\n.rmap-pop .rmap-t { display: block; font-weight: 600; font-size: 18px; color: var(--rmap-title); line-height: 1.35; margin: 1px 0 6px; }\n.rmap-pop .rmap-au, .rmap-pop .rmap-ve { color: var(--rmap-muted); font-size: 14px; }\n.rmap-pop .rmap-s { margin: 14px 0 0; }\n.rmap-pop .rmap-ab { margin: 14px 0 0; color: var(--rmap-muted); font-size: 14px; }\n.rmap-pop .rmap-go { margin: 12px 0 0; font-weight: 600; }\n@media (prefers-reduced-motion: reduce) { .rmap-node circle { transition: none; } }\n/* narrow screens: a smaller card, the picture above the text */\n@media (max-width: 640px) {\n  .rmap-pop { padding: 14px 16px 12px; font-size: 14px; line-height: 1.5; }\n  .rmap-pop .rmap-head { grid-template-columns: 1fr; }\n  .rmap-pop img { width: 100%; height: 140px; }\n  .rmap-pop .rmap-t { font-size: 16.5px; }\n}\n";
  if (!D) return;
  var script = document.currentScript;
  // images sit next to this file, wherever the page that shows the map is
  var here = script && script.src ? script.src.replace(/[^\/]*([?#].*)?$/, "") : "";

  // the map goes into the first empty <div data-research-map></div> on the page; without one, where
  // this script sits in the page, or at the end of the page if the script sits in <head>
  var draw = function (box) {
    box.dataset.rmapDone = "1";
    box.classList.add("rmap");
    if (!document.getElementById("rmap-style")) {
      var st = document.createElement("style");
      st.id = "rmap-style"; st.textContent = CSS;
      document.head.appendChild(st);
    }

    var T = D.themes, R = 8, NS = "http://www.w3.org/2000/svg", cur = {};
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
    var safeUrl = function (u) {  // only web, mail and same-site addresses
      if (!u) return "";
      try { var p = new URL(u, location.href).protocol; } catch (e) { return ""; }
      return p === "http:" || p === "https:" || p === "mailto:" ? u : "";
    };
    var el = function (tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(e);
      return e;
    };
    var short = function (t) { return t.split(/[:?]/)[0]; };
    // touch screens: a dot is smaller than a fingertip, so a tap opens the nearest dot within reach, and
    // the fake hover a browser sends after a tap is ignored
    var lastTouch = 0, touchy = navigator.maxTouchPoints > 0;
    document.addEventListener("touchstart", function () { lastTouch = Date.now(); }, { passive: true, capture: true });
    var fromTouch = function () { return Date.now() - lastTouch < 900; };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && cur.esc) cur.esc(); });
    document.addEventListener("click", function (e) { if (cur.outside && !box.contains(e.target)) cur.outside(); });

    var render = function (mode) {
      var beside = mode === "beside", B = D.layouts[mode], panes = [];
      box.innerHTML = '<div class="' + (beside ? "rmap-row" : "rmap-wrap") + '"></div>' +
        '<p class="rmap-key"><span class="rmap-k"><i class="rmap-dot"></i>Published or in proof <i class="rmap-dot rmap-hollow"></i>Working paper</span>' +
        (beside ? "" : '<span class="rmap-views"><a href="#" data-mv="map" class="rmap-on">Map</a> \u00b7 <a href="#" data-mv="time">Timeline</a></span>') + "</p>";
      var host = box.firstChild;
      if (beside) {
        // the map and the timeline side by side, each pane as wide as its drawing, so both share one scale
        ["map", "time"].forEach(function (v) {
          var w = document.createElement("div");
          w.className = "rmap-wrap";
          w.style.flex = B[v].W + " 1 0";
          host.appendChild(w);
          panes.push(pane(w, host, B[v], v, panes));
        });
      } else panes.push(pane(host, host, B, "both", panes));
      cur.esc = function () { panes.forEach(function (q) { q.esc(); }); };
      cur.outside = function () { panes.forEach(function (q) { q.outside(); }); };
    };

    // one drawing: view "both" (the map, which switches to the timeline), "map" or "time". The card goes
    // in popHost, so a card opened on the timeline may reach over the map beside it. A pane tells the
    // other panes what the reader points at, opens or filters, and they show the same paper or theme.
    var pane = function (wrap, popHost, L, view, panes) {
      var W = L.W, H = L.H, Ht = L.Ht || L.H, M = L.map || L.time, TM = L.time || L.map, api = {};
      var others = function (fn) { panes.forEach(function (q) { if (q !== api) fn(q); }); };

      var venn = D.style === "overlap";
      var count = T.map(function () { return 0; });
      var P = D.papers.map(function (f) {
        var ts = f.ts || [f.th];  // every theme the paper is in; f.th, its home theme, sets its color
        ts.forEach(function (k) { count[k]++; });
        return { f: f, theme: f.th, ts: ts, nb: {} };
      });
      P.forEach(function (p, i) { p.m = M[i]; p.tm = TM[i]; var at = view === "time" ? p.tm : p.m; p.x = at[0]; p.y = at[1]; });

      wrap.innerHTML = '<svg class="rmap-svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' +
        (view === "time" ? "Timeline" : "Map") + " of " + P.length + ' papers, grouped by theme"></svg>';
      var svg = wrap.querySelector("svg"), pop = document.createElement("div");
      pop.className = "rmap-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-label", "Paper details"); pop.hidden = true;
      popHost.appendChild(pop);
      if (view === "time") svg.classList.add("rmap-time");
      svg.style.maxWidth = Math.round(W * 1.3) + "px";  // a small map is not blown up past 1.3 times its size
      if (venn) svg.classList.add("rmap-venn");

      var byLine = function (f) {
        return f.a.map(function (a) { return a === D.owner ? "<b>" + esc(a) + "</b>" : esc(a); }).join(", ");
      };
      var yearOf = function (f) { return f.y && f.v.toLowerCase().indexOf(String(f.y).toLowerCase()) < 0 ? (f.v ? ", " : "") + esc(f.y) : ""; };

      // timeline scaffolding. Wide: a lane per theme (names in the left margin), years along the bottom.
      // Tall: a column per theme (names on top), years down the left side.
      var A = L.axis || {}, span = Math.max(A.y1 - A.y0, 1), every = span > 12 ? 2 : 1;
      var axis = el("g", { class: "rmap-axis" }, svg);
      if (!L.axis) {  // a map-only pane has no timeline
      } else if (A.tall) {
        T.forEach(function (t, i) {
          if (i) el("line", { x1: A.left + i * A.colw, x2: A.left + i * A.colw, y1: 4, y2: Ht - 4 }, axis);
          var e = el("text", { x: A.left + (i + .5) * A.colw, y: 16 + A.off[i], style: "fill:" + t.color + ";font-size:" + A.fs + "px", class: "rmap-lane rmap-lane-top" }, axis);
          A.names[i].forEach(function (s, j) { el("tspan", { x: A.left + (i + .5) * A.colw, dy: j ? Math.round(A.fs * 1.2) : 0 }, e).textContent = s; });
        });
        el("line", { x1: 4, x2: W - 4, y1: A.top - 6, y2: A.top - 6 }, axis);
        A.years.forEach(function (yy) {
          if (yy[0] === A.y1 || (yy[0] - A.y0) % every === 0 && A.y1 - yy[0] >= every) el("text", { x: A.left - 8, y: yy[1] + 4, class: "rmap-year rmap-year-side" }, axis).textContent = yy[0];
        });
      } else {
        if ((W - A.left - A.right) / span < 34) every = 2;  // a label on every other year when years sit close
        var xOf = function (y) { return A.y1 > A.y0 ? A.left + (y - A.y0) / span * (W - A.left - A.right) : (A.left + W - A.right) / 2; };
        T.forEach(function (t, i) {
          el("line", { x1: 8, x2: W - 8, y1: A.top + i * A.lane, y2: A.top + i * A.lane }, axis);
          el("text", { x: A.left - 30, y: A.top + (i + .5) * A.lane + 8, style: "fill:" + t.color, class: "rmap-lane" }, axis).textContent = t.name;
        });
        el("line", { x1: 8, x2: W - 8, y1: A.top + T.length * A.lane, y2: A.top + T.length * A.lane }, axis);
        for (var y = A.y0; y <= A.y1; y++) if (y === A.y1 || (y - A.y0) % every === 0 && A.y1 - y >= every) el("text", { x: xOf(y), y: Ht - 18, class: "rmap-year" }, axis).textContent = y;
      }

      var haloG = el("g", { class: "rmap-halos" }, svg), bandG = el("g", { class: "rmap-bands" }, svg);
      var linkG = el("g", {}, svg), labelG = el("g", {}, svg), ghostG = el("g", { class: "rmap-ghost" }, svg);
      var nodeG = el("g", {}, svg), hoverG = el("g", {}, svg);

      var tapNearest = function (ev) {
        var m = svg.getScreenCTM(); if (!m) return false;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        var best = -1, bd = (R * 3.2) * (R * 3.2);
        P.forEach(function (p, j) { var dx = p.x - pt.x, dy = p.y - pt.y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = j; } });
        if (best < 0) return false;
        if (pinned === best) closePop(); else openPop(best);
        return true;
      };

      // a click on a bubble or a theme name shows only that theme; a second click shows all again
      var themeOn = null, held = null;  // held: a paper whose card is open in the other pane
      var setTheme = function (k) {
        if (pinned !== null) { pinned = null; pop.hidden = true; }
        held = null;
        themeOn = k;
        svg.classList.toggle("rmap-dim", k !== null);
        P.forEach(function (p) { p.g.classList.toggle("rmap-on", p.ts.indexOf(k) >= 0); });
        labels.forEach(function (e, j) { e.classList.toggle("rmap-on", j === k); });
      };
      var showTheme = function (k) {
        closePop();
        var to = themeOn === k ? null : k;
        setTheme(to);
        others(function (q) { q.peerTheme(to); });
      };
      (L.halos || []).forEach(function (h, k) {
        var c = el("circle", { class: "rmap-halo", cx: h.x, cy: h.y, r: h.r, style: "fill:" + T[k].color + ";stroke:" + T[k].color }, haloG);
        el("title", {}, c).textContent = T[k].name + ": " + count[k] + (count[k] === 1 ? " paper" : " papers");
        c.addEventListener("click", function (ev) {
          ev.stopPropagation();
          if (touchy && fromTouch() && tapNearest(ev)) return;
          showTheme(k);
        });
      });
      // one soft band per pair of linked themes, thicker for more links; paper-to-paper lines show only for
      // the paper you point at
      var pair = {};
      if (!venn && L.halos) D.links.forEach(function (l) {  // overlapping circles need no bands
        var a = P[l[0]], b = P[l[1]];
        if (a.theme === b.theme) return;
        var k = Math.min(a.theme, b.theme) + "-" + Math.max(a.theme, b.theme);
        pair[k] = (pair[k] || 0) + 1;
      });
      Object.keys(pair).forEach(function (k) {
        var ab = k.split("-").map(Number), h1 = L.halos[ab[0]], h2 = L.halos[ab[1]];
        var dx = h2.x - h1.x, dy = h2.y - h1.y, d = Math.sqrt(dx * dx + dy * dy) || 1, ux = dx / d, uy = dy / d;
        var x1 = h1.x + ux * h1.r, y1 = h1.y + uy * h1.r, x2 = h2.x - ux * h2.r, y2 = h2.y - uy * h2.r;
        var bend = 0.12 * (d - h1.r - h2.r), cx = (x1 + x2) / 2 - uy * bend, cy = (y1 + y2) / 2 + ux * bend;
        el("path", { class: "rmap-band", d: "M" + x1 + "," + y1 + " Q" + cx + "," + cy + " " + x2 + "," + y2,
                     "stroke-width": Math.min(1 + 1.1 * pair[k], 14) }, bandG);
      });
      var labels = !L.labels ? [] : T.map(function (t, k) {
        var lb = L.labels[k], lines = lb.lines || [t.name], size = lb.size || 13.5, an = lb.anchor || "middle";
        var wd = Math.max.apply(null, lines.map(function (s) { return s.length; })) * size * 0.56;
        var lo = an === "start" ? 6 : an === "end" ? wd + 6 : wd / 2 + 6, hi = an === "start" ? W - wd - 6 : an === "end" ? W - 6 : W - wd / 2 - 6;
        var x = Math.min(Math.max(lb.x, lo), hi);
        var e = el("text", { class: "rmap-label", x: x, y: lb.y, style: "fill:" + t.color }, labelG);
        e.style.fontSize = size + "px";
        e.style.textAnchor = an;
        lines.forEach(function (s, i) { el("tspan", { x: x, dy: i ? size * 1.15 : 0 }, e).textContent = s; });
        e.addEventListener("click", function (ev) { ev.stopPropagation(); showTheme(k); });
        return e;
      });

      var pinned = null, links = [];
      P.forEach(function (p, i) {
        var c = T[p.theme].color;
        var g = el("g", { class: "rmap-node", transform: "translate(" + p.x + "," + p.y + ")", tabindex: 0, role: "button",
                          "aria-label": p.f.t + (p.f.y ? " (" + p.f.y + ")" : "") }, nodeG);
        el("circle", { r: R, style: "fill:" + (p.f.w ? "#fff" : c) + ";stroke:" + c }, g);  // inline, so the host page's CSS cannot recolor it
        // hover: the title at once; the card only on a click or tap
        g.addEventListener("mouseenter", function () {
          if (fromTouch()) return;
          if (pinned === null && themeOn === null && held === null) focus(i); else hoverLabel(p);
          nudge(i);
          others(function (q) { q.peerHover(i); });
        });
        g.addEventListener("mouseleave", function () {
          if (fromTouch()) return;
          nudge(null);
          if (pinned === null && themeOn === null && held === null) unfocus(); else hoverG.textContent = "";
          others(function (q) { q.peerLeave(); });
        });
        var toggle = function () { if (pinned === i) closePop(); else openPop(i); };
        g.addEventListener("click", function (ev) { ev.stopPropagation(); toggle(); });
        g.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); toggle(); } });
        p.g = g;
      });
      svg.addEventListener("click", function (ev) {
        if (touchy && fromTouch() && tapNearest(ev)) return;
        if (pinned !== null) closePop();
        else if (held !== null) others(function (q) { q.closePop(); });
        else if (themeOn !== null) showTheme(themeOn);
      });

      D.links.forEach(function (l) {
        var a = l[0], b = l[1];
        var e = el("line", { class: "rmap-link", "stroke-width": 0.6 + 5 * l[2] }, linkG);
        P[a].nb[b] = l[3]; P[b].nb[a] = l[3];
        links.push({ a: a, b: b, e: e });
      });
      var place = function () {
        P.forEach(function (p) { p.g.setAttribute("transform", "translate(" + (p.x + p.dx) + "," + (p.y + p.dy) + ")"); });
        links.forEach(function (l) {
          var a = P[l.a], b = P[l.b];
          l.e.setAttribute("x1", a.x + a.dx); l.e.setAttribute("y1", a.y + a.dy);
          l.e.setAttribute("x2", b.x + b.dx); l.e.setAttribute("y2", b.y + b.dy);
        });
      };

      // the dots drift a little away from the pointer as it moves through them; a hovered dot grows and its
      // neighbours step aside; all settle back when the pointer leaves
      var GROW = 1.6, PUSH = 9, REACH = 46, DRIFT = 5, FIELD = 60, hot = null;
      var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      P.forEach(function (p) { p.dx = p.dy = p.tx = p.ty = 0; });
      var easing = false;
      var ease = function () {
        var moving = false;
        P.forEach(function (p) {
          p.dx += (p.tx - p.dx) * 0.14; p.dy += (p.ty - p.dy) * 0.14;
          if (Math.abs(p.tx - p.dx) > 0.05 || Math.abs(p.ty - p.dy) > 0.05) moving = true; else { p.dx = p.tx; p.dy = p.ty; }
        });
        place();
        easing = moving;
        if (moving) requestAnimationFrame(ease);
      };
      var kick = function () { if (!easing) { easing = true; requestAnimationFrame(ease); } };
      // a dot drifts away from the pointer, most at a third of FIELD and not at all right under it, so a dot
      // never slips away from the pointer that reaches for it
      var drift = function (mx, my) {
        if (still || hot !== null) return;
        P.forEach(function (q) {
          q.tx = q.ty = 0;
          if (mx === null) return;
          var ex = q.x - mx, ey = q.y - my, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= FIELD) return;
          var u = d / FIELD, f = DRIFT * 6.75 * u * (1 - u) * (1 - u);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };
      svg.addEventListener("mousemove", function (ev) {
        var m = svg.getScreenCTM();
        if (!m) return;
        var pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(m.inverse());
        drift(pt.x, pt.y);
      });
      svg.addEventListener("mouseleave", function () { drift(null, null); });
      var nudge = function (i) {
        hot = i;
        P.forEach(function (q, j) {
          q.g.classList.toggle("rmap-hot", j === i);
          q.tx = q.ty = 0;
          if (i === null || j === i || still) return;
          var ex = q.x - P[i].x, ey = q.y - P[i].y, d = Math.sqrt(ex * ex + ey * ey) || 1;
          if (d >= REACH) return;
          var f = PUSH * (1 - d / REACH) * (1 - d / REACH) + (d < R * GROW + R ? R * GROW + R + 2 - d : 0);
          q.tx = ex / d * f; q.ty = ey / d * f;
        });
        kick();
      };

      var hoverLabel = function (p) {
        hoverG.textContent = "";
        var s = p.f.h || short(p.f.t);  // a long title's short handle (papers.yaml, handle:)
        var t = el("text", { class: "rmap-hover", x: p.x, y: p.y - R * GROW - 5, "text-anchor": "middle" }, hoverG);
        t.textContent = s.length > 60 ? s.slice(0, 58) + "\u2026" : s;
        // keep it inside the box: shorten it if it is wider than the box, then slide it in from the edge
        var w = t.getComputedTextLength ? t.getComputedTextLength() : 0;
        while (w > W - 8 && s.length > 8) { s = s.slice(0, Math.floor(s.length * (W - 8) / w) - 1); t.textContent = s + "\u2026"; w = t.getComputedTextLength(); }
        if (w) t.setAttribute("x", Math.min(Math.max(p.x, w / 2 + 4), W - w / 2 - 4));
      };
      var focus = function (i, quiet) {  // quiet: no title (the reader points at the paper in the other pane)
        var p = P[i];
        svg.classList.add("rmap-dim");
        P.forEach(function (q, j) { q.g.classList.toggle("rmap-on", j === i || p.nb[j] !== undefined); });
        links.forEach(function (l) { l.e.classList.toggle("rmap-on", l.a === i || l.b === i); });
        if (quiet) hoverG.textContent = ""; else hoverLabel(p);
        showPosted(i);
      };
      // on the timeline, a published paper with posted: also shows the year it first came out (a hollow
      // dot in a slot kept free for it), joined to the published dot by a curve
      var G = {};
      (L.ghost || []).forEach(function (g) { G[g[0]] = [g[1], g[2]]; });
      var showPosted = function (i) {
        ghostG.textContent = "";
        var g = G[i], p = P[i];
        if (!g || !svg.classList.contains("rmap-time")) return;
        // an arc that bows over the dots between the two years (to the left of them on the tall timeline)
        var c = T[p.theme].color, x = p.tm[0], y = p.tm[1];
        var bow = Math.min(0.22 * Math.hypot(x - g[0], y - g[1]) + 8, A.tall ? 0.45 * A.colw : 0.45 * A.lane);
        var d = "M" + g[0] + "," + g[1] + " Q" + (A.tall ? Math.min(g[0], x) - 2 * bow + "," + (g[1] + y) / 2
                                                          : (g[0] + x) / 2 + "," + (Math.min(g[1], y) - 2 * bow)) + " " + x + "," + y;
        el("path", { d: d, style: "stroke:" + c }, ghostG);
        el("circle", { cx: g[0], cy: g[1], r: R, style: "stroke:" + c }, ghostG);
      };
      var unfocus = function () {
        hoverG.textContent = ""; ghostG.textContent = "";
        svg.classList.remove("rmap-dim");
        P.forEach(function (p) { p.g.classList.remove("rmap-on"); });
        links.forEach(function (l) { l.e.classList.remove("rmap-on"); });
      };

      // the card: opens beside the dot, inside the map's box, never over the dot
      var openPop = function (i) {
        var p = P[i], f = p.f, u = safeUrl(f.u), img = safeUrl(f.f);
        if (themeOn !== null) { themeOn = null; labels.forEach(function (e) { e.classList.remove("rmap-on"); }); }
        pinned = i; held = null; focus(i);
        others(function (q) { q.peerPin(i); });
        pop.innerHTML =
          '<button type="button" class="rmap-x" aria-label="Close">\u00d7</button>' +
          '<div class="rmap-head">' + (img ? '<img src="' + esc(/^(https?:|\/)/i.test(img) ? img : here + img) + '" alt="">' : "") +
          '<div><span class="rmap-tag">' + p.ts.map(function (k) { return '<span style="color:' + esc(T[k].color) + '">' + esc(T[k].name) + "</span>"; }).join(" \u00b7 ") + "</span>" +
          (u ? '<a class="rmap-t" href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(f.t) + "</a>" : '<span class="rmap-t">' + esc(f.t) + "</span>") +
          '<div class="rmap-au">' + byLine(f) + '</div><div class="rmap-ve"><em>' + esc(f.v) + "</em>" + yearOf(f) + "</div>" +
          (f.ps ? '<div class="rmap-ve">Working paper ' + esc(f.ps) + " \u2192 published " + esc(f.y) + "</div>" : "") + "</div></div>" +
          (f.s ? '<p class="rmap-s">' + esc(f.s) + "</p>" : f.ab ? '<p class="rmap-ab">' + esc(f.ab) + "</p>" : "") +
          (u ? '<p class="rmap-go"><a href="' + esc(u) + '" target="_blank" rel="noopener">Read the paper \u2197</a></p>' : "");
        pop.hidden = false;
        pop.querySelector(".rmap-x").addEventListener("click", function (e) { e.stopPropagation(); closePop(); });
        placePop(p);
      };
      pop.addEventListener("click", function (e) { e.stopPropagation(); });
      var placePop = function (p) {
        var r = svg.getBoundingClientRect(), w = popHost.getBoundingClientRect(), k = r.width / W;
        var x = r.left - w.left + (p.x + p.dx) * k, y = r.top - w.top + (p.y + p.dy) * k, pw = pop.offsetWidth, ph = pop.offsetHeight, gap = R * k + 14;
        // beside the dot if a side has room; otherwise above or below it
        var side = x + gap + pw <= w.width ? x + gap : x - gap - pw >= 0 ? x - gap - pw : null, top;
        if (side !== null) top = Math.max(0, Math.min(y - 40, w.height - ph));
        else {
          side = Math.max(0, Math.min(x - pw / 2, w.width - pw));
          var dn = y + R * GROW * k + 10, up = y - (R * GROW * k + 24) - ph;
          top = dn + ph <= w.height || up < 0 && w.height - y >= y ? dn : up;
        }
        pop.style.left = side + "px";
        pop.style.top = top + "px";
      };
      var closePop = function () {
        var was = pinned;
        pinned = null; pop.hidden = true; unfocus();
        if (was !== null) others(function (q) { q.peerUnpin(); });
      };

      // Map / Timeline
      var animate = function (to, done) {
        var from = P.map(function (p) { return [p.x, p.y]; }), t0 = performance.now(), dur = still ? 1 : 650;
        var step = function (now) {
          var u = Math.min(1, (now - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          P.forEach(function (p, i) { p.x = from[i][0] + (to[i][0] - from[i][0]) * e; p.y = from[i][1] + (to[i][1] - from[i][1]) * e; });
          place();
          if (u < 1) requestAnimationFrame(step); else if (done) done();
        };
        requestAnimationFrame(step);
      };
      // the map and the timeline may differ in height: grow the box before the dots move, shrink it after
      var setH = function (h) { svg.setAttribute("viewBox", "0 0 " + W + " " + h); };
      box.querySelectorAll("[data-mv]").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          box.querySelectorAll("[data-mv]").forEach(function (b) { b.classList.toggle("rmap-on", b === a); });
          closePop(); nudge(null);
          if (themeOn !== null) showTheme(themeOn);
          var time = a.dataset.mv === "time";
          svg.classList.toggle("rmap-time", time);
          var h = time ? Ht : H, now = +svg.getAttribute("viewBox").split(" ")[3];
          if (h > now) setH(h);
          animate(P.map(function (p) { return time ? p.tm : p.m; }), function () { setH(h); });
        });
      });
      // what the other pane asks for
      api.peerHover = function (i) { if (pinned === null && themeOn === null && held === null) focus(i, true); nudge(i); };
      api.peerLeave = function () { nudge(null); if (pinned === null && themeOn === null && held === null) unfocus(); };
      api.peerPin = function (i) { setTheme(null); held = i; focus(i, true); };
      api.peerUnpin = function () { held = null; if (pinned === null && themeOn === null) unfocus(); };
      api.peerTheme = function (k) { unfocus(); setTheme(k); };
      api.closePop = function () { closePop(); };
      api.esc = function () { if (pinned !== null) closePop(); else if (themeOn !== null) showTheme(themeOn); };
      api.outside = function () { if (pinned !== null) closePop(); };
      place();
      return api;
    };

    // a narrow box (a phone, or a narrow column) gets the tall layout; redraw when the width crosses over.
    // The switch point moves 20 px away from the current layout, so a scrollbar that comes and goes with
    // the new layout cannot flip it back and forth.
    // With timeline: beside, a box wide enough to show both at four fifths of their size or more gets them
    // side by side.
    var mode = null, S = D.layouts.beside;
    var fit = function () {
      var w = box.clientWidth, cut = mode === "wide" ? 580 : mode === "tall" ? 620 : 600;
      var m = w && w < cut ? "tall" : "wide";
      if (S && w >= 0.8 * (S.map.W + S.time.W + 28) + (mode === "beside" ? -20 : mode ? 20 : 0)) m = "beside";
      if (m !== mode) { mode = m; render(m); }
    };
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(box); else window.addEventListener("resize", fit);
  };
  var slot = function () {
    var s = document.querySelectorAll("[data-research-map]");
    for (var i = 0; i < s.length; i++) if (!s[i].dataset.rmapDone) return s[i];
    return null;
  };
  if (script && document.body && document.body.contains(script)) {
    var b = slot();
    if (!b) { b = document.createElement("div"); script.parentNode.insertBefore(b, script); }
    draw(b);
  } else {
    var later = function () {
      var b = slot();
      if (!b) { b = document.createElement("div"); document.body.appendChild(b); }
      draw(b);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", later); else later();
  }
})();
