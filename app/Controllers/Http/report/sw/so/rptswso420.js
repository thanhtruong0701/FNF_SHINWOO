"use strict";
const Helpers = use('Helpers')
const Antl = use("Antl");
const Utils = use("Utils");
const DBService = use("DBService")
var Excel = use('exceljs');
var workbook = new Excel.Workbook();
class rptswso420 {
    async rptswso420_01({ request, response, auth }) {
        try {
            /****************************** Get Param *********************************/

            let { para } = request.get(['para']);
            /********* Parse pram to json ********/
            var item = JSON.parse(para);
            const user = await auth.getUser();
            //var COMP_ID         = item.P_COMP_ID, COMP_NM = item.P_COMP_NM, COMP_TAX = item.P_COMP_TAX, COMP_ADD = item.P_COMP_ADD;
            const p_crt_by = user.USER_ID;
            const p_language = request.header("accept-language", "ENG");

            var file_nm = [item.P_FILE_NAME_NEW];
            var file_type = ".xlsx";
            var full_nm = file_nm + file_type;
            var file_new = file_nm + p_crt_by + file_type;
			//rpt_swso420__delivery
            var _resourcesPath = "report/sw/10" + '/' + "rpt_swso420__delivery_v2.xlsx"; 
            var _store = "LG_SEL_5010094_1";
            var _store2 = "LG_SEL_6009540_2_NJ";
            var _store3 = "SW_SEL_SWSO420_01";
            var _param = [item.P_COMPANY,item.P_LOCATION,item.P_DATE_TYPE,item.P_ORDER_FROM,item.P_ORDER_TO,item.P_ORDER_NO,item.P_LABEL_TYPE];
			

            /***************************** Return failded ****************************/
            if (!user) {
                return response.send(Utils.response(false, "Request failed!", null));
            }
            /****************************** Begin call store and write excell *********/
            else {
                /********* Call store  ***************/
                //var dt_m  = await DBService.callProcCursor(_store, _param, p_language, p_crt_by);
                //var dt_m2 = await DBService.callProcCursor(_store2, _param, p_language, p_crt_by);
                var dt_m3 = await DBService.callProcCursor(_store3, _param, p_language, p_crt_by);
                 
                /********* Read file excel ********/
                const templateFile = Helpers.resourcesPath(_resourcesPath);
                await workbook.xlsx.readFile(templateFile);
                var worksheet = workbook.getWorksheet(1);

                /********* Write file excel ********/
                var row = worksheet.getRow(7);
                var pos = 7;
 
                /*row.getCell(2).value = item.P_MONTH_D;
                row.getCell(8).value = item.P_DATE_TODAY;

                if (dt_m.length > 1) {
                    worksheet.duplicateRow(pos, dt_m.length - 2, true);
                }

                for (var i = 0; i < dt_m.length; i++) {
                    var row = worksheet.getRow(pos + i);
                    row.getCell(1).value = dt_m[i].YYYYMM;
                    row.getCell(2).value = dt_m[i].TYPE_10;
                    row.getCell(3).value = dt_m[i].TYPE_20;
                    row.getCell(4).value = dt_m[i].TYPE_30;
                    row.getCell(5).value = dt_m[i].TYPE_40;
                    row.getCell(6).value = dt_m[i].TOTAL_QTY;
                    row.getCell(8).value = dt_m2[i].MM;
                    row.getCell(9).value = dt_m2[i].AP_AMT;
                    row.getCell(10).value = dt_m2[i].AR_AMT;
                }

                pos = dt_m.length+11*/

                if (dt_m3.length > 1) {
					//row.getCell(1).value = dt_m3.length;
                    worksheet.duplicateRow(pos, dt_m3.length-2, true);
                }            
               for (var j = 0; j < dt_m3.length; j++) {
					if(j >0)
					{
						if(dt_m3[j].CONTAINER_NAME==dt_m3[j-1].CONTAINER_NAME)
						{
							worksheet.mergeCells(pos+j, 2, pos+j+1, 2);
						}
						//worksheet.mergeCells(pos+i, 8, pos+i, 10);
					}
                    

                }
                //worksheet.mergeCells(7, 2, 9, 2);
                //worksheet.mergeCells(pos-1, 8, pos-1, 10);

                for (var i = 1; i <= dt_m3.length; i++) {
                    var row = worksheet.getRow(pos++);
					/*if(i >1)
					{
						if(dt_m3[i-1].CUST_NAME_ENG==dt_m3[i].CUST_NAME_ENG)
						{
							worksheet.mergeCells(pos-1, 2, pos, 2);
						}
						//worksheet.mergeCells(pos+i, 8, pos+i, 10);
					}*/
                    row.getCell(1).value = dt_m3[i-1].CONTAINER_NAME;
                    row.getCell(2).value = dt_m3[i-1].CUST_NAME_ENG;
                    row.getCell(3).value = dt_m3[i-1].ORDERDATE;
                    row.getCell(4).value = dt_m3[i-1].ORDERNO;
                    row.getCell(5).value = dt_m3[i-1].STYLE_NO;
                    row.getCell(6).value = dt_m3[i-1].COLOR;
                    row.getCell(7).value = dt_m3[i-1].SIZES;
					row.getCell(8).value = dt_m3[i-1].KIND;
                    row.getCell(9).value  =dt_m3[i-1].QTY;
                    row.getCell(10).value =dt_m3[i-1].TOTAL_QTY;
                    row.getCell(11).value =dt_m3[i-1].CBM;
                    row.getCell(12).value =dt_m3[i-1].UNIT;
                    //row.getCell(7).value = dt_m3[i].TYPE_40;
				  
                }
				
				
                /********* Print file excel ********/
                const reportFile = Helpers.tmpPath(file_new);
                await workbook.xlsx.writeFile(reportFile);
                return response.attachment(reportFile, file_new)

            }
        }
        catch (e) {
            // Utils.Logger({ LVL: "error", MODULE: "Report", FUNC: "Picking_list", CONTENT: e.message }) 
            //return response.send(null);
            console.log(e)
            return response.send(Utils.response(false, e.message, null))
        }
    }
	//===========report---detail---barcode--ANTA----------------
	async rptswsoNK030_01_bk({ request, response, auth }) {
        try {
            /****************************** Get Param *********************************/

            let { para } = request.get(['para']);
            /********* Parse pram to json ********/
            var item = JSON.parse(para);
            const user = await auth.getUser();
            //var COMP_ID         = item.P_COMP_ID, COMP_NM = item.P_COMP_NM, COMP_TAX = item.P_COMP_TAX, COMP_ADD = item.P_COMP_ADD;
            const p_crt_by = user.USER_ID;
            const p_language = request.header("accept-language", "ENG");

            var file_nm = [item.P_FILE_NAME_NEW];
            var file_type = ".xlsx";
            var full_nm = file_nm + file_type;
            var file_new = file_nm + p_crt_by + file_type;
			//rpt_swso420__delivery
            var _resourcesPath = "report/sw/nk" + '/' + "rpt_swnk030_barcode_detail_v01.xlsx"; 
            var _store = "SZ_SEL_SWNK030_EXPORT_MST_NOCACHE";
            var _store2 = "LG_SEL_6009540_2_NJ";
            var _store3 = "SZ_SEL_SWNK030_EXPORT_NOCACHE";
            var _param = [item.p_company_pk,item.p_PartnerCD_NM,item.p_AccCD_NM,item.p_AccountType,item.p_month,item.p_factory_pk,item.p_month_to];
			
            /***************************** Return failded ****************************/
            if (!user) {
                return response.send(Utils.response(false, "Request failed!", null));
            }
            /****************************** Begin call store and write excell *********/
            else {
                /********* Call store  ***************/
                var dt_m  = await DBService.callProcCursor(_store, _param, p_language, p_crt_by);
                //var dt_m2 = await DBService.callProcCursor(_store2, _param, p_language, p_crt_by);
                var dt_m3 = await DBService.callProcCursor(_store3, _param, p_language, p_crt_by);
                 
                /********* Read file excel ********/
                const templateFile = Helpers.resourcesPath(_resourcesPath);
                await workbook.xlsx.readFile(templateFile);
                var worksheet = workbook.getWorksheet(1);

                /********* Write file excel ********/
                //var row = worksheet.getRow(7);
                var pos = 13;
				var total_dtl_pos=dt_m3.length+12;
				
				if (dt_m.length > 0) {
                    var row7 = worksheet.getRow(7);  
					row7.getCell(7).value = dt_m[0].UPPER_NAME;
					var row8 = worksheet.getRow(8);
					row8.getCell(1).value = dt_m[0].PO_NO;
					row8.getCell(7).value = dt_m[0].SERIES;
					var row9 = worksheet.getRow(9);
					row9.getCell(7).value = dt_m[0].IMPLEMENTATION_STANDARDS;
					var row10 = worksheet.getRow(10);
					row10.getCell(7).value = dt_m[0].RETAIL_PRICE;
					
					worksheet.mergeCells(total_dtl_pos,6,total_dtl_pos,9);
					var rowDeli_date = worksheet.getRow(total_dtl_pos);
					
					rowDeli_date.getCell(6).font  = { italic: false, bold: true, color: {argb:'000000'}, size:20, name: 'Calibri'};
					
					rowDeli_date.getCell(6).value = dt_m[0].OGAC_DATE;
                }
 
               /* if (dt_m3.length > 1) {
                    worksheet.duplicateRow(pos, dt_m3.length-4, true);
                }*/
				var pos_01 = 14;
				for (var i = 0; i < dt_m3.length; i++) {
					var row = worksheet.getRow(pos_01+i);
					var row2 = worksheet.getRow(pos_01+i-3);
				if((i)%2===0 && i< dt_m3.length-3)
					{
						
						console.log("a "+i%2);
						for (let k = 1; k <= 40; k++) 
						{
							row.getCell(k).fill = {type: "pattern", pattern: "solid", fgColor: { argb: 'FFDAB9'}};
							row.getCell(k).alignment = { vertical: 'middle', horizontal: 'center' };
							 
						}
						
					}
					else{
						
						if(i == dt_m3.length-1)
						{
							console.log("b "+i%2);
							for (let k2 = 1; k2 <= 40; k2++) 
							{
								row2.getCell(k2).border = {
															top: {style:'medium', color: {argb:'A6A6A6'}},
															left: {style:'medium', color: {argb:'A6A6A6'}},
															bottom: {style:'medium', color: {argb:'A6A6A6'}},
															right: {style:'medium', color: {argb:'A6A6A6'}}
														}; 
								row2.getCell(k2).alignment = { vertical: 'middle', horizontal: 'center' };
								row2.getCell(k2).font.bold  = true;	
							}
							
							
						}
						else
						{
							for (let k3 = 1; k3 <= 40; k3++) 
							{
								row.getCell(k3).alignment = { vertical: 'middle', horizontal: 'center' };	
							}
						}
						//row.getCell(2).font = {  color: { argb: '000000'} };
						
					}
				}
                //worksheet.mergeCells(7, 2, 9, 2);
                //worksheet.mergeCells(pos-1, 8, pos-1, 10);
				var pos_dtl = 11;
                for (var i = 0; i < dt_m3.length; i++) {
					
                    var row = worksheet.getRow(pos_dtl+i);
					
					/*if(i >1)
					{
						if(dt_m3[i-1].CUST_NAME_ENG==dt_m3[i].CUST_NAME_ENG)
						{
							worksheet.mergeCells(pos-1, 2, pos, 2);
						}
						//worksheet.mergeCells(pos+i, 8, pos+i, 10);
					}*/
					if(i>1 && i < dt_m3.length-1)
					{
						row.getCell(1).value = i-1;
					
					}
                    row.getCell(2).value = dt_m3[i].BARCODE;
                    row.getCell(3).value = dt_m3[i].SIZE_CODE;
                    row.getCell(4).value = dt_m3[i].ATT01;
                    row.getCell(5).value = dt_m3[i].ATT02;
                    row.getCell(6).value = dt_m3[i].ATT03;
                    row.getCell(7).value = dt_m3[i].ATT04;
					row.getCell(8).value = dt_m3[i].ATT05;
                    row.getCell(9).value  =dt_m3[i].ATT06;
                    row.getCell(10).value =dt_m3[i].ATT07;
                    row.getCell(11).value =dt_m3[i].ATT08;
                    row.getCell(12).value =dt_m3[i].ATT09;
					
					row.getCell(13).value = dt_m3[i].ATT10;
                    row.getCell(14).value = dt_m3[i].ATT11;
                    row.getCell(15).value = dt_m3[i].ATT12;
                    row.getCell(16).value = dt_m3[i].ATT13;
					row.getCell(17).value = dt_m3[i].ATT14;
                    row.getCell(18).value  =dt_m3[i].ATT15;
                    row.getCell(19).value =dt_m3[i].ATT16;
                    row.getCell(20).value =dt_m3[i].ATT17;
                    row.getCell(21).value =dt_m3[i].ATT18;
					
					row.getCell(22).value = dt_m3[i].ATT19;
                    row.getCell(23).value = dt_m3[i].ATT20;
                    row.getCell(24).value = dt_m3[i].ATT21;
                    row.getCell(25).value = dt_m3[i].ATT22;
					row.getCell(26).value = dt_m3[i].ATT23;
                    row.getCell(27).value  =dt_m3[i].ATT24;
                    row.getCell(28).value =dt_m3[i].ATT25;
                    row.getCell(29).value =dt_m3[i].ATT26;
                    row.getCell(30).value =dt_m3[i].ATT27;
					
					row.getCell(31).value = dt_m3[i].ATT28;
                    row.getCell(32).value = dt_m3[i].ATT29;
                    row.getCell(33).value = dt_m3[i].ATT30;
					
					row.getCell(34).value = dt_m3[i].TOTAL;
                    row.getCell(35).value = dt_m3[i].G_TOTAL;
                    row.getCell(36).value = dt_m3[i].LOSS;
                    row.getCell(37).value = dt_m3[i].EXTRA;
                    row.getCell(38).value = dt_m3[i].PRINTED_NO;
                    row.getCell(39).value = dt_m3[i].REMAIN;
					row.getCell(40).value = dt_m3[i].PRINTED_TIME;
					
                }
				
				
                /********* Print file excel ********/
                const reportFile = Helpers.tmpPath(file_new);
                await workbook.xlsx.writeFile(reportFile);
                return response.attachment(reportFile, file_new)

            }
        }
        catch (e) {
            // Utils.Logger({ LVL: "error", MODULE: "Report", FUNC: "Picking_list", CONTENT: e.message }) 
            //return response.send(null);
            console.log(e)
            return response.send(Utils.response(false, e.message, null))
        }
    }
	//=============END===DETAIL====BARCODE=======ANTA============
	//===========report---detail---barcode--ANTA-----english-----------
	async rptswsoNK040_01({ request, response, auth }) {
        try {
            /****************************** Get Param *********************************/

            let { para } = request.get(['para']);
            /********* Parse pram to json ********/
            var item = JSON.parse(para);
            const user = await auth.getUser();
            //var COMP_ID         = item.P_COMP_ID, COMP_NM = item.P_COMP_NM, COMP_TAX = item.P_COMP_TAX, COMP_ADD = item.P_COMP_ADD;
            const p_crt_by = user.USER_ID;
            const p_language = request.header("accept-language", "ENG");

            var file_nm = [item.P_FILE_NAME_NEW];
            var file_type = ".xlsx";
            var full_nm = file_nm + file_type;
            var file_new = file_nm + p_crt_by + file_type;
			//rpt_swso420__delivery
            var _resourcesPath = "report/sw/nk" + '/' + "rpt_swnk030_barcode_detail_v01.xlsx"; 
            var _store = "SZ_SEL_SWNK040_EXPORT_MST_NOCACHE";
            var _store2 = "LG_SEL_6009540_2_NJ";
            var _store3 = "SZ_SEL_SWNK040_EXPORT_NOCACHE";
            var _param = [item.p_company_pk,item.p_PartnerCD_NM,item.p_AccCD_NM,item.p_AccountType,item.p_month,item.p_factory_pk,item.p_month_to];
			
            /***************************** Return failded ****************************/
            if (!user) {
                return response.send(Utils.response(false, "Request failed!", null));
            }
            /****************************** Begin call store and write excell *********/
            else {
                /********* Call store  ***************/
                var dt_m  = await DBService.callProcCursor(_store, _param, p_language, p_crt_by);
                //var dt_m2 = await DBService.callProcCursor(_store2, _param, p_language, p_crt_by);
                var dt_m3 = await DBService.callProcCursor(_store3, _param, p_language, p_crt_by);
                 
                /********* Read file excel ********/
                const templateFile = Helpers.resourcesPath(_resourcesPath);
                await workbook.xlsx.readFile(templateFile);
                var worksheet = workbook.getWorksheet(1);

                /********* Write file excel ********/
                //var row = worksheet.getRow(7);
                var pos = 13;
				
				if (dt_m.length > 0) {
                    var row7 = worksheet.getRow(7);  
					row7.getCell(7).value = dt_m[0].UPPER_NAME;
					var row8 = worksheet.getRow(8);
					row8.getCell(1).value = dt_m[0].PO_NO;
					row8.getCell(7).value = dt_m[0].SERIES;
					var row9 = worksheet.getRow(9);
					row9.getCell(7).value = dt_m[0].IMPLEMENTATION_STANDARDS;
					var row10 = worksheet.getRow(10);
					row10.getCell(7).value = dt_m[0].RETAIL_PRICE;
                }
 
               /* if (dt_m3.length > 1) {
                    worksheet.duplicateRow(pos, dt_m3.length-4, true);
                }*/
				var pos_01 = 14;
				for (var i = 0; i < dt_m3.length; i++) {
					var row = worksheet.getRow(pos_01+i);
					var row2 = worksheet.getRow(pos_01+i-3);
				if((i)%2===0 && i< dt_m3.length-3)
					{
						
						console.log("a "+i%2);
						for (let k = 1; k <= 19; k++) 
						{
							row.getCell(k).fill = {type: "pattern", pattern: "solid", fgColor: { argb: 'FFDAB9'}};
							row.getCell(k).alignment = { vertical: 'middle', horizontal: 'center' };
							 
						}
						
					}
					else{
						
						if(i == dt_m3.length-1)
						{
							console.log("b "+i%2);
							for (let k2 = 1; k2 <= 19; k2++) 
							{
								row2.getCell(k2).border = {
															top: {style:'medium', color: {argb:'A6A6A6'}},
															left: {style:'medium', color: {argb:'A6A6A6'}},
															bottom: {style:'medium', color: {argb:'A6A6A6'}},
															right: {style:'medium', color: {argb:'A6A6A6'}}
														}; 
								row2.getCell(k2).alignment = { vertical: 'middle', horizontal: 'center' };
								row2.getCell(k2).font.bold  = true;	
							}
							
							
						}
						else
						{
							for (let k3 = 1; k3 <= 19; k3++) 
							{
								row.getCell(k3).alignment = { vertical: 'middle', horizontal: 'center' };	
							}
						}
						//row.getCell(2).font = {  color: { argb: '000000'} };
						
					}
				}
                //worksheet.mergeCells(7, 2, 9, 2);
                //worksheet.mergeCells(pos-1, 8, pos-1, 10);
				var pos_dtl = 11;
                for (var i = 0; i < dt_m3.length; i++) {
					
                    var row = worksheet.getRow(pos_dtl+i);
					
					/*if(i >1)
					{
						if(dt_m3[i-1].CUST_NAME_ENG==dt_m3[i].CUST_NAME_ENG)
						{
							worksheet.mergeCells(pos-1, 2, pos, 2);
						}
						//worksheet.mergeCells(pos+i, 8, pos+i, 10);
					}*/
					if(i>1 && i < dt_m3.length-1)
					{
						row.getCell(1).value = i-1;
					
					}
                    row.getCell(2).value = dt_m3[i].BARCODE;
                    row.getCell(3).value = dt_m3[i].SIZE_CODE;
                    row.getCell(4).value = dt_m3[i].ATT01;
                    row.getCell(5).value = dt_m3[i].ATT02;
                    row.getCell(6).value = dt_m3[i].ATT03;
                    row.getCell(7).value = dt_m3[i].ATT04;
					row.getCell(8).value = dt_m3[i].ATT05;
                    row.getCell(9).value  =dt_m3[i].ATT06;
                    row.getCell(10).value =dt_m3[i].ATT07;
                    row.getCell(11).value =dt_m3[i].ATT08;
                    row.getCell(12).value =dt_m3[i].ATT09;
					row.getCell(13).value = dt_m3[i].TOTAL;
                    row.getCell(14).value = dt_m3[i].G_TOTAL;
                    row.getCell(15).value = dt_m3[i].LOSS;
                    row.getCell(16).value = dt_m3[i].EXTRA;
                    row.getCell(17).value = dt_m3[i].PRINTED_NO;
                    row.getCell(18).value = dt_m3[i].REMAIN;
					row.getCell(19).value = dt_m3[i].PRINTED_TIME;
					
                }
				
				
                /********* Print file excel ********/
                const reportFile = Helpers.tmpPath(file_new);
                await workbook.xlsx.writeFile(reportFile);
                return response.attachment(reportFile, file_new)

            }
        }
        catch (e) {
            // Utils.Logger({ LVL: "error", MODULE: "Report", FUNC: "Picking_list", CONTENT: e.message }) 
            //return response.send(null);
            console.log(e)
            return response.send(Utils.response(false, e.message, null))
        }
    }
	//=============END===DETAIL====BARCODE=======ANTA=====ENGLISH=======
	//===========report--DETAIL====BARCODE=======ANTA====english(QR)--
	async rptswsoNK050_01({ request, response, auth }) {
        try {
            /****************************** Get Param *********************************/

            let { para } = request.get(['para']);
            /********* Parse pram to json ********/
            var item = JSON.parse(para);
            const user = await auth.getUser();
            //var COMP_ID         = item.P_COMP_ID, COMP_NM = item.P_COMP_NM, COMP_TAX = item.P_COMP_TAX, COMP_ADD = item.P_COMP_ADD;
            const p_crt_by = user.USER_ID;
            const p_language = request.header("accept-language", "ENG");

            var file_nm = [item.P_FILE_NAME_NEW];
            var file_type = ".xlsx";
            var full_nm = file_nm + file_type;
            var file_new = file_nm + p_crt_by + file_type;
			//rpt_swso420__delivery
            var _resourcesPath = "report/sw/nk" + '/' + "rpt_swnk030_barcode_detail_v01.xlsx"; 
            var _store = "SZ_SEL_SWNK030_EXPORT_MST_NOCACHE";
            var _store2 = "LG_SEL_6009540_2_NJ";
            var _store3 = "SZ_SEL_SWNK050_EXPORT_NOCACHE";
            var _param = [item.p_company_pk,item.p_PartnerCD_NM,item.p_AccCD_NM,item.p_AccountType,item.p_month,item.p_factory_pk,item.p_month_to];
			
            /***************************** Return failded ****************************/
            if (!user) {
                return response.send(Utils.response(false, "Request failed!", null));
            }
            /****************************** Begin call store and write excell *********/
            else {
                /********* Call store  ***************/
                var dt_m  = await DBService.callProcCursor(_store, _param, p_language, p_crt_by);
                //var dt_m2 = await DBService.callProcCursor(_store2, _param, p_language, p_crt_by);
                var dt_m3 = await DBService.callProcCursor(_store3, _param, p_language, p_crt_by);
                 
                /********* Read file excel ********/
                const templateFile = Helpers.resourcesPath(_resourcesPath);
                await workbook.xlsx.readFile(templateFile);
                var worksheet = workbook.getWorksheet(1);

                /********* Write file excel ********/
                //var row = worksheet.getRow(7);
                var pos = 13;
				var total_dtl_pos=dt_m3.length+12;
				
				if (dt_m.length > 0) {
					var row1 = worksheet.getRow(1);  
					row1.getCell(1).value = dt_m[0].ITEM_NAME;
					
					var row2 = worksheet.getRow(3);  
					row2.getCell(3).value = dt_m[0].FACTORY;
					
					var row3 = worksheet.getRow(4);  
					row3.getCell(3).value = dt_m[0].ORDER_NO;
					
					var row4 = worksheet.getRow(5);  
					row4.getCell(3).value = dt_m[0].DPO;
					
					var row5 = worksheet.getRow(6);  
					row5.getCell(3).value = dt_m[0].GENDER;
					
					
                    var row7 = worksheet.getRow(7);  
					row7.getCell(7).value = dt_m[0].SERIES;
					
					var row8 = worksheet.getRow(8);
					row8.getCell(1).value = dt_m[0].PO_NO;
					row8.getCell(7).value = dt_m[0].UPPER_NAME;
					
					var row9 = worksheet.getRow(9);
					row9.getCell(7).value = dt_m[0].IMPLEMENTATION_STANDARDS;
					
					var row10 = worksheet.getRow(10);
					row10.getCell(7).value = dt_m[0].RETAIL_PRICE;
					
					worksheet.mergeCells(total_dtl_pos,7,total_dtl_pos,10);
					var rowDeli_date = worksheet.getRow(total_dtl_pos);
					rowDeli_date.height = 38.3;
					rowDeli_date.getCell(7).font  = { italic: false, bold: true, color: {argb:'000000'}, size:30, name: 'Calibri'};
					
					rowDeli_date.getCell(7).value = dt_m[0].OGAC_DATE;
					
					
                }
 
               /* if (dt_m3.length > 1) {
                    worksheet.duplicateRow(pos, dt_m3.length-4, true);
                }*/
				var pos_01 = 13;
				for (var i = 0; i < dt_m3.length; i++) {
					var row = worksheet.getRow(pos_01+i);
					var row2 = worksheet.getRow(pos_01+i-2);
				if((i)%2===0 && i< dt_m3.length-3)
					{
						
						console.log("a "+i%2);
						for (let k = 1; k <= 20; k++) 
						{
							row.getCell(k).fill = {type: "pattern", pattern: "solid", fgColor: { argb: 'FFDAB9'}};
							row.getCell(k).alignment = { vertical: 'middle', horizontal: 'center' };
							
							if(i>1 && i < dt_m3.length-2)
								{
									row.getCell(1).border = {left: {style:'medium', color: 'black'}};
									row.getCell(19).border = {left: {style:'medium', color: 'black'},right: {style:'medium', color: 'black'}}; 
									row.getCell(20).border = {right: {style:'medium', color: 'black'}};
								}
							 
						}
						
					}
					else{
						
						if(i == dt_m3.length-1)
						{
							console.log("b "+i%2);
							for (let k2 = 1; k2 <= 20; k2++) 
							{
								row2.getCell(k2).border = {
															top: {style:'medium', color: 'black'},
															left: {style:'medium', color: 'black'},
															bottom: {style:'medium', color: 'black'},
															right: {style:'medium', color: 'black'}
														}; 
								row2.getCell(k2).alignment = { vertical: 'middle', horizontal: 'center' };
								row2.getCell(k2).font.bold  = true;	
							}
							
							
						}
						else
						{
							for (let k3 = 1; k3 <= 20; k3++) 
							{
								row.getCell(k3).alignment = { vertical: 'middle', horizontal: 'center' };	
								
								if(i>1 && i < dt_m3.length-2)
								{
									row.getCell(1).border = {left: {style:'medium', color: 'black'}};
									row.getCell(19).border = {left: {style:'medium', color: 'black'},right: {style:'medium', color: 'black'}}; 
									row.getCell(20).border = {right: {style:'medium', color: 'black'}};
								}
							}
						}
						//row.getCell(2).font = {  color: { argb: '000000'} };
						
					}
				}
                //worksheet.mergeCells(7, 2, 9, 2);
                //worksheet.mergeCells(pos-1, 8, pos-1, 10);
				var pos_dtl = 11;
                for (var i = 0; i < dt_m3.length; i++) {
					
                    var row = worksheet.getRow(pos_dtl+i);
					
					/*if(i >1)
					{
						if(dt_m3[i-1].CUST_NAME_ENG==dt_m3[i].CUST_NAME_ENG)
						{
							worksheet.mergeCells(pos-1, 2, pos, 2);
						}
						//worksheet.mergeCells(pos+i, 8, pos+i, 10);
					}*/
					if(i>1 && i < dt_m3.length-1)
					{
						row.getCell(1).value = i-1;
						worksheet.mergeCells(pos_dtl+i, 2, pos_dtl+i, 3);
					
					}
                    row.getCell(2).value = dt_m3[i].BARCODE;
                    row.getCell(4).value = dt_m3[i].SIZE_CODE;
                    row.getCell(5).value = dt_m3[i].ATT01;
                    row.getCell(6).value = dt_m3[i].ATT02;
                    row.getCell(7).value = dt_m3[i].ATT03;
                    row.getCell(8).value = dt_m3[i].ATT04;
					row.getCell(9).value = dt_m3[i].ATT05;
                    row.getCell(10).value  =dt_m3[i].ATT06;
                    row.getCell(11).value =dt_m3[i].ATT07;
                    row.getCell(12).value =dt_m3[i].ATT08;
                    row.getCell(13).value =dt_m3[i].ATT09;
					
					/*row.getCell(13).value = dt_m3[i].ATT10;
                    row.getCell(14).value = dt_m3[i].ATT11;
                    row.getCell(15).value = dt_m3[i].ATT12;
                    row.getCell(16).value = dt_m3[i].ATT13;
					row.getCell(17).value = dt_m3[i].ATT14;
                    row.getCell(18).value  =dt_m3[i].ATT15;
                    row.getCell(19).value =dt_m3[i].ATT16;
                    row.getCell(20).value =dt_m3[i].ATT17;
                    row.getCell(21).value =dt_m3[i].ATT18;
					
					row.getCell(22).value = dt_m3[i].ATT19;
                    row.getCell(23).value = dt_m3[i].ATT20;
                    row.getCell(24).value = dt_m3[i].ATT21;
                    row.getCell(25).value = dt_m3[i].ATT22;
					row.getCell(26).value = dt_m3[i].ATT23;
                    row.getCell(27).value  =dt_m3[i].ATT24;
                    row.getCell(28).value =dt_m3[i].ATT25;
                    row.getCell(29).value =dt_m3[i].ATT26;
                    row.getCell(30).value =dt_m3[i].ATT27;
					
					row.getCell(31).value = dt_m3[i].ATT28;
                    row.getCell(32).value = dt_m3[i].ATT29;
                    row.getCell(33).value = dt_m3[i].ATT30;*/
					
					row.getCell(14).value = dt_m3[i].TOTAL;
                    row.getCell(15).value = dt_m3[i].G_TOTAL;
                    row.getCell(16).value = dt_m3[i].LOSS;
                    row.getCell(17).value = dt_m3[i].EXTRA;
                    row.getCell(18).value = dt_m3[i].PRINTED_NO;
                    row.getCell(19).value = dt_m3[i].REMAIN;
					row.getCell(20).value = dt_m3[i].PRINTED_TIME;
					
                }
				
				
                /********* Print file excel ********/
                const reportFile = Helpers.tmpPath(file_new);
                await workbook.xlsx.writeFile(reportFile);
                return response.attachment(reportFile, file_new)

            }
        }
        catch (e) {
            // Utils.Logger({ LVL: "error", MODULE: "Report", FUNC: "Picking_list", CONTENT: e.message }) 
            //return response.send(null);
            console.log(e)
            return response.send(Utils.response(false, e.message, null))
        }
    }
	//=============END===DETAIL====BARCODE=======ANTA====english(QR)========
	//===========report---detail---barcode--ANTA----------------
	async rptswsoNK030_01({ request, response, auth }) {
        try {
            /****************************** Get Param *********************************/

            let { para } = request.get(['para']);
            /********* Parse pram to json ********/
            var item = JSON.parse(para);
            const user = await auth.getUser();
            //var COMP_ID         = item.P_COMP_ID, COMP_NM = item.P_COMP_NM, COMP_TAX = item.P_COMP_TAX, COMP_ADD = item.P_COMP_ADD;
            const p_crt_by = user.USER_ID;
            const p_language = request.header("accept-language", "ENG");

            var file_nm = [item.P_FILE_NAME_NEW];
            var file_type = ".xlsx";
            var full_nm = file_nm + file_type;
            var file_new = file_nm + p_crt_by + file_type;
			//rpt_swso420__delivery
            var _resourcesPath = "report/sw/nk" + '/' + "rpt_swnk030_barcode_detail_v01.xlsx"; 
            var _store = "SZ_SEL_SWNK030_EXPORT_MST_NOCACHE";
            var _store2 = "SZ_SEL_SWNK030_EXPORT_H_NOCACHE";
            var _store3 = "SZ_SEL_SWNK030_EXPORT_NOCACHE";
            var _param = [item.p_company_pk,item.p_PartnerCD_NM,item.p_AccCD_NM,item.p_AccountType,item.p_month,item.p_factory_pk,item.p_month_to];
			
            /***************************** Return failded ****************************/
            if (!user) {
                return response.send(Utils.response(false, "Request failed!", null));
            }
            /****************************** Begin call store and write excell *********/
            else {
                /********* Call store  ***************/
                var dt_m  = await DBService.callProcCursor(_store, _param, p_language, p_crt_by);
                var dt_m2 = await DBService.callProcCursor(_store2, _param, p_language, p_crt_by);
                var dt_m3 = await DBService.callProcCursor(_store3, _param, p_language, p_crt_by);
                 
                /********* Read file excel ********/
                const templateFile = Helpers.resourcesPath(_resourcesPath);
                await workbook.xlsx.readFile(templateFile);
                var worksheet = workbook.getWorksheet(1);

                /********* Write file excel ********/
                //var row = worksheet.getRow(7);
               var pos = 13;
				var total_dtl_pos=dt_m3.length+14;
				
				if (dt_m.length > 0) {
					var row1 = worksheet.getRow(1);  
					row1.getCell(1).value = dt_m[0].ITEM_NAME;
					
					var row2 = worksheet.getRow(3);  
					row2.getCell(3).value = dt_m[0].FACTORY;
					
					var row3 = worksheet.getRow(4);  
					row3.getCell(3).value = dt_m[0].ORDER_NO;
					
					var row4 = worksheet.getRow(5);  
					row4.getCell(3).value = dt_m[0].DPO;
					
					var row5 = worksheet.getRow(6);  
					row5.getCell(3).value = dt_m[0].GENDER;
					
					
                    var row7 = worksheet.getRow(7);  
					row7.getCell(7).value = dt_m[0].SERIES;
					
					var row8 = worksheet.getRow(8);
					row8.getCell(1).value = dt_m[0].PO_NO;
					row8.getCell(7).value = dt_m[0].UPPER_NAME;
					
					var row9 = worksheet.getRow(9);
					row9.getCell(7).value = dt_m[0].IMPLEMENTATION_STANDARDS;
					
					var row10 = worksheet.getRow(10);
					row10.getCell(7).value = dt_m[0].RETAIL_PRICE;
					
					
					worksheet.mergeCells(total_dtl_pos,7,total_dtl_pos,10);
					var rowDeli_date = worksheet.getRow(total_dtl_pos);
					
					rowDeli_date.height = 38.3; 
					rowDeli_date.getCell(7).font  = { italic: false, bold: true, color: {argb:'000000'}, size:30, name: 'Calibri'};
					
					rowDeli_date.getCell(7).value = dt_m[0].OGAC_DATE;
					
					
                }
 
               /* if (dt_m3.length > 1) {
                    worksheet.duplicateRow(pos, dt_m3.length-4, true);
                }*/
				var pos_01 = 12;
				for (var i = 0; i < dt_m3.length; i++) {
					var row = worksheet.getRow(pos_01+i);
					var row2 = worksheet.getRow(pos_01+i);
				if((i)%2!=0 && i< dt_m3.length-1)
					{
						
						console.log("a "+i%2);
						for (let k = 1; k <= 20; k++) 
						{
							row.getCell(k).fill = {type: "pattern", pattern: "solid", fgColor: { argb: 'FFDAB9'}};
							row.getCell(k).alignment = { vertical: 'middle', horizontal: 'center' };
							if(i>0 && i < dt_m3.length-1)
								{
									row.getCell(1).border = {left: {style:'medium', color: 'black'}};
									row.getCell(19).border = {left: {style:'medium', color: 'black'},right: {style:'medium', color: 'black'}}; 
									row.getCell(20).border = {right: {style:'medium', color: 'black'}};
								}
								
								/*if(k>2)
								{
									var _formatAmt = ('VND'=='VND'?'_(* #,##0_);_(* (#,##0);_(* "-"_);_(@_)':'_(* #,##0.00_);_(* (#,##0.00);_(* "-"_);_(@_)');
									
									row.getCell(k).numFmt  = _formatAmt;
								}*/
							 
						}
								
							
						//row.getCell(19).border = {left: {style:'medium', color: {argb:'A6A6A6'}},right: {style:'medium', color: {argb:'A6A6A6'}}}; 
						//row.getCell(20).border = {right: {style:'medium', color: {argb:'A6A6A6'}}}; 
						
					}
					else{
						
						if(i == dt_m3.length-1)
						{
							console.log("b "+i%2);
							for (let k2 = 1; k2 <= 20; k2++) 
							{
								row2.getCell(k2).border = {
															top: {style:'medium', color: 'black'},
															left: {style:'medium', color: 'black'},
															bottom: {style:'medium', color: 'black'},
															right: {style:'medium', color: 'black'}
														}; 
								row2.getCell(k2).alignment = { vertical: 'middle', horizontal: 'center' };
								row2.getCell(k2).font.bold  = true;	
							}
							
							
						}
						else
						{
							for (let k3 = 1; k3 <= 20; k3++) 
							{
								row.getCell(k3).alignment = { vertical: 'middle', horizontal: 'center' };
								
								//row.getCell(19).border = {left: {style:'solid', color: {argb:'A6A6A6'}},right: {style:'medium', color: {argb:'A6A6A6'}}};
								if(i>1 && i < dt_m3.length-1)
								{
									row.getCell(1).border = {left: {style:'medium', color: 'black'}};
									row.getCell(19).border = {left: {style:'medium', color: 'black'},right: {style:'medium', color: 'black'}}; 
									row.getCell(20).border = {right: {style:'medium', color: 'black'}};
								}
							}
							
						}
						//row.getCell(2).font = {  color: { argb: '000000'} };
						
					}
				}
                //worksheet.mergeCells(7, 2, 9, 2);
                //worksheet.mergeCells(pos-1, 8, pos-1, 10);
				
				
				var pos_dtl = 11;
                for (var i = 0; i < dt_m2.length; i++) {
					
                    var row = worksheet.getRow(pos_dtl+i);
					
					/*if(i >1)
					{
						if(dt_m3[i-1].CUST_NAME_ENG==dt_m3[i].CUST_NAME_ENG)
						{
							worksheet.mergeCells(pos-1, 2, pos, 2);
						}
						//worksheet.mergeCells(pos+i, 8, pos+i, 10);
					}*/
					if(i>1 && i < dt_m2.length)
					{
						row.getCell(1).value = i-1;
						worksheet.mergeCells(pos_dtl+i, 2, pos_dtl+i, 3);
					
					}
                    row.getCell(2).value = dt_m2[i].BARCODE;
                    row.getCell(4).value = dt_m2[i].SIZE_CODE;
                    row.getCell(5).value = dt_m2[i].ATT01;
                    row.getCell(6).value = dt_m2[i].ATT02;
                    row.getCell(7).value = dt_m2[i].ATT03;
                    row.getCell(8).value = dt_m2[i].ATT04;
					row.getCell(9).value = dt_m2[i].ATT05;
                    row.getCell(10).value= dt_m2[i].ATT06;
                    row.getCell(11).value= dt_m2[i].ATT07;
                    row.getCell(12).value= dt_m2[i].ATT08;
                    row.getCell(13).value= dt_m2[i].ATT09;
					
					row.getCell(14).value = dt_m2[i].TOTAL;
                    row.getCell(15).value = dt_m2[i].G_TOTAL;
                    row.getCell(16).value = dt_m2[i].LOSS;
                    row.getCell(17).value = dt_m2[i].EXTRA;
                    row.getCell(18).value = dt_m2[i].PRINTED_NO;
                    row.getCell(19).value = dt_m2[i].REMAIN;
					row.getCell(20).value = dt_m2[i].PRINTED_TIME;
					
                }
//---------------------------------------------------------------------------------------				
				var pos_dtl = 12;
                for (var i = 0; i < dt_m3.length; i++) {
					
                    var row = worksheet.getRow(pos_dtl+i);
					
					/*if(i >1)
					{
						if(dt_m3[i-1].CUST_NAME_ENG==dt_m3[i].CUST_NAME_ENG)
						{
							worksheet.mergeCells(pos-1, 2, pos, 2);
						}
						//worksheet.mergeCells(pos+i, 8, pos+i, 10);
					}*/
					if( i < dt_m3.length-1)
					{
						row.getCell(1).value = i+1;
						worksheet.mergeCells(pos_dtl+i, 2, pos_dtl+i, 3);
						row.getCell(2).alignment = { vertical: 'middle', horizontal: 'center' };
					
					}
                    row.getCell(2).value = dt_m3[i].BARCODE;
                    row.getCell(4).value = dt_m3[i].SIZE_CODE;
                    row.getCell(5).value = dt_m3[i].ATT01;
                    row.getCell(6).value = dt_m3[i].ATT02;
                    row.getCell(7).value = dt_m3[i].ATT03;
                    row.getCell(8).value = dt_m3[i].ATT04;
					row.getCell(9).value = dt_m3[i].ATT05;
                    row.getCell(10).value  =dt_m3[i].ATT06;
                    row.getCell(11).value =dt_m3[i].ATT07;
                    row.getCell(12).value =dt_m3[i].ATT08;
                    row.getCell(13).value =dt_m3[i].ATT09;
					
					/*row.getCell(13).value = dt_m3[i].ATT10;
                    row.getCell(14).value = dt_m3[i].ATT11;
                    row.getCell(15).value = dt_m3[i].ATT12;
                    row.getCell(16).value = dt_m3[i].ATT13;
					row.getCell(17).value = dt_m3[i].ATT14;
                    row.getCell(18).value  =dt_m3[i].ATT15;
                    row.getCell(19).value =dt_m3[i].ATT16;
                    row.getCell(20).value =dt_m3[i].ATT17;
                    row.getCell(21).value =dt_m3[i].ATT18;
					
					row.getCell(22).value = dt_m3[i].ATT19;
                    row.getCell(23).value = dt_m3[i].ATT20;
                    row.getCell(24).value = dt_m3[i].ATT21;
                    row.getCell(25).value = dt_m3[i].ATT22;
					row.getCell(26).value = dt_m3[i].ATT23;
                    row.getCell(27).value  =dt_m3[i].ATT24;
                    row.getCell(28).value =dt_m3[i].ATT25;
                    row.getCell(29).value =dt_m3[i].ATT26;
                    row.getCell(30).value =dt_m3[i].ATT27;
					
					row.getCell(31).value = dt_m3[i].ATT28;
                    row.getCell(32).value = dt_m3[i].ATT29;
                    row.getCell(33).value = dt_m3[i].ATT30;*/
					
					row.getCell(14).value = dt_m3[i].TOTAL;
                    row.getCell(15).value = dt_m3[i].G_TOTAL;
                    row.getCell(16).value = dt_m3[i].LOSS;
                    row.getCell(17).value = dt_m3[i].EXTRA;
                    row.getCell(18).value = dt_m3[i].PRINTED_NO;
                    row.getCell(19).value = dt_m3[i].REMAIN;
					row.getCell(20).value = dt_m3[i].PRINTED_TIME;
					
                }
                /********* Print file excel ********/
                const reportFile = Helpers.tmpPath(file_new);
                await workbook.xlsx.writeFile(reportFile);
                return response.attachment(reportFile, file_new)

            }
        }
        catch (e) {
            // Utils.Logger({ LVL: "error", MODULE: "Report", FUNC: "Picking_list", CONTENT: e.message }) 
            //return response.send(null);
            console.log(e)
            return response.send(Utils.response(false, e.message, null))
        }
    }
	//----------------------end-----china----anta-----------------------------------
	//===========report---detail---barcode--ANTA---QR---english----------
	async rptswsoNK050_02({ request, response, auth }) {
        try {
            /****************************** Get Param *********************************/

            let { para } = request.get(['para']);
            /********* Parse pram to json ********/
            var item = JSON.parse(para);
            const user = await auth.getUser();
            //var COMP_ID         = item.P_COMP_ID, COMP_NM = item.P_COMP_NM, COMP_TAX = item.P_COMP_TAX, COMP_ADD = item.P_COMP_ADD;
            const p_crt_by = user.USER_ID;
            const p_language = request.header("accept-language", "ENG");

            var file_nm = [item.P_FILE_NAME_NEW];
            var file_type = ".xlsx";
            var full_nm = file_nm + file_type;
            var file_new = file_nm + p_crt_by + file_type;
			//rpt_swso420__delivery
            var _resourcesPath = "report/sw/nk" + '/' + "rpt_swnk050_barcode_detail_v02.xlsx"; 
            var _store = "SZ_SEL_SWNK050_EXPORT_MST_NOCACHE";
            var _store2 = "SZ_SEL_SWNK030_EXPORT_H_NOCACHE";
            var _store3 = "SZ_SEL_SWNK050_EXPORT_NOCACHE";
            var _param = [item.p_company_pk,item.p_PartnerCD_NM,item.p_AccCD_NM,item.p_AccountType,item.p_month,item.p_factory_pk,item.p_month_to];
			
            /***************************** Return failded ****************************/
            if (!user) {
                return response.send(Utils.response(false, "Request failed!", null));
            }
            /****************************** Begin call store and write excell *********/
            else {
                /********* Call store  ***************/
                var dt_m  = await DBService.callProcCursor(_store, _param, p_language, p_crt_by);
                var dt_m2 = await DBService.callProcCursor(_store2, _param, p_language, p_crt_by);
                var dt_m3 = await DBService.callProcCursor(_store3, _param, p_language, p_crt_by);
                 
                /********* Read file excel ********/
                const templateFile = Helpers.resourcesPath(_resourcesPath);
                await workbook.xlsx.readFile(templateFile);
                var worksheet = workbook.getWorksheet(1);

                /********* Write file excel ********/
                //var row = worksheet.getRow(7);
               var pos = 13;
				var total_dtl_pos=dt_m3.length+14;
				
				if (dt_m.length > 0) {
					var row1 = worksheet.getRow(1);  
					row1.getCell(1).value = dt_m[0].ITEM_NAME;
					
					var row2 = worksheet.getRow(3);  
					row2.getCell(3).value = dt_m[0].FACTORY;
					
					var row3 = worksheet.getRow(4);  
					row3.getCell(3).value = dt_m[0].ORDER_NO;
					
					var row4 = worksheet.getRow(5);  
					row4.getCell(3).value = dt_m[0].DPO;
					
					var row5 = worksheet.getRow(6);  
					row5.getCell(3).value = dt_m[0].GENDER;
					
					
                    var row7 = worksheet.getRow(7);  
					row7.getCell(7).value = dt_m[0].UPPER_NAME;
					
					var row8 = worksheet.getRow(8);
					row8.getCell(1).value = dt_m[0].PO_NO;
					row8.getCell(7).value = dt_m[0].OUTSOLE;
					
					var row9 = worksheet.getRow(9);
					row9.getCell(7).value = dt_m[0].COLOR;
					
					/*var row10 = worksheet.getRow(10);
					row10.getCell(7).value = dt_m[0].RETAIL_PRICE;*/
					
					
					worksheet.mergeCells(total_dtl_pos,7,total_dtl_pos,10);
					var rowDeli_date = worksheet.getRow(total_dtl_pos);
					
					rowDeli_date.height = 38.3; 
					rowDeli_date.getCell(7).font  = { italic: false, bold: true, color: {argb:'000000'}, size:30, name: 'Calibri'};
					
					rowDeli_date.getCell(7).value = dt_m[0].OGAC_DATE;
					
					
                }
 
               /* if (dt_m3.length > 1) {
                    worksheet.duplicateRow(pos, dt_m3.length-4, true);
                }*/
				var pos_01 = 12;
				for (var i = 0; i < dt_m3.length; i++) {
					var row = worksheet.getRow(pos_01+i);
					var row2 = worksheet.getRow(pos_01+i);
				if((i)%2==0 && i< dt_m3.length-1)
					{
						
						console.log("a "+i%2);
						for (let k = 1; k <= 20; k++) 
						{
							row.getCell(k).fill = {type: "pattern", pattern: "solid", fgColor: { argb: 'FFDAB9'}};
							row.getCell(k).alignment = { vertical: 'middle', horizontal: 'center' };
							if(i>0 && i < dt_m3.length-1)
								{
									row.getCell(1).border = {left: {style:'medium', color: 'black'}};
									row.getCell(19).border = {left: {style:'medium', color: 'black'},right: {style:'medium', color: 'black'}}; 
									row.getCell(20).border = {right: {style:'medium', color: 'black'}};
								}
								
								/*if(k>2)
								{
									var _formatAmt = ('VND'=='VND'?'_(* #,##0_);_(* (#,##0);_(* "-"_);_(@_)':'_(* #,##0.00_);_(* (#,##0.00);_(* "-"_);_(@_)');
									
									row.getCell(k).numFmt  = _formatAmt;
								}*/
							 
						}
								
							
						//row.getCell(19).border = {left: {style:'medium', color: {argb:'A6A6A6'}},right: {style:'medium', color: {argb:'A6A6A6'}}}; 
						//row.getCell(20).border = {right: {style:'medium', color: {argb:'A6A6A6'}}}; 
						
					}
					else{
						
						if(i == dt_m3.length-1)
						{
							console.log("b "+i%2);
							for (let k2 = 1; k2 <= 20; k2++) 
							{
								row2.getCell(k2).border = {
															top: {style:'medium', color: 'black'},
															left: {style:'medium', color: 'black'},
															bottom: {style:'medium', color: 'black'},
															right: {style:'medium', color: 'black'}
														}; 
								row2.getCell(k2).alignment = { vertical: 'middle', horizontal: 'center' };
								row2.getCell(k2).font.bold  = true;	
							}
							
							
						}
						else
						{
							for (let k3 = 1; k3 <= 20; k3++) 
							{
								row.getCell(k3).alignment = { vertical: 'middle', horizontal: 'center' };
								
								//row.getCell(19).border = {left: {style:'solid', color: {argb:'A6A6A6'}},right: {style:'medium', color: {argb:'A6A6A6'}}};
								if(i>1 && i < dt_m3.length-1)
								{
									row.getCell(1).border = {left: {style:'medium', color: 'black'}};
									row.getCell(19).border = {left: {style:'medium', color: 'black'},right: {style:'medium', color: 'black'}}; 
									row.getCell(20).border = {right: {style:'medium', color: 'black'}};
								}
							}
							
						}
						//row.getCell(2).font = {  color: { argb: '000000'} };
						
					}
				}
                //worksheet.mergeCells(7, 2, 9, 2);
                //worksheet.mergeCells(pos-1, 8, pos-1, 10);
				
				
				var pos_dtl = 11;
                for (var i = 0; i < dt_m2.length; i++) {
					
                    var row = worksheet.getRow(pos_dtl+i);
					
					if(i>1 && i < dt_m2.length)
					{
						row.getCell(1).value = i-1;
						worksheet.mergeCells(pos_dtl+i, 2, pos_dtl+i, 3);
					
					}
                    row.getCell(2).value = dt_m2[i].BARCODE;
                    row.getCell(4).value = dt_m2[i].SIZE_CODE;
                    row.getCell(5).value = dt_m2[i].ATT01;
                    row.getCell(6).value = dt_m2[i].ATT02;
                    row.getCell(7).value = dt_m2[i].ATT03;
                    row.getCell(8).value = dt_m2[i].ATT04;
					row.getCell(9).value = dt_m2[i].ATT05;
                    row.getCell(10).value= dt_m2[i].ATT06;
                    row.getCell(11).value= dt_m2[i].ATT07;
                    row.getCell(12).value= dt_m2[i].ATT08;
                    row.getCell(13).value= dt_m2[i].ATT09;
					
					row.getCell(14).value = dt_m2[i].TOTAL;
                    row.getCell(15).value = dt_m2[i].G_TOTAL;
                    row.getCell(16).value = dt_m2[i].LOSS;
                    row.getCell(17).value = dt_m2[i].EXTRA;
                    row.getCell(18).value = dt_m2[i].PRINTED_NO;
                    row.getCell(19).value = dt_m2[i].REMAIN;
					row.getCell(20).value = dt_m2[i].PRINTED_TIME;
					
                }
//---------------------------------------------------------------------------------------				
				var pos_dtl = 12;
                for (var i = 0; i < dt_m3.length; i++) {
					
                    var row = worksheet.getRow(pos_dtl+i);
					
					/*if(i >1)
					{
						if(dt_m3[i-1].CUST_NAME_ENG==dt_m3[i].CUST_NAME_ENG)
						{
							worksheet.mergeCells(pos-1, 2, pos, 2);
						}
						//worksheet.mergeCells(pos+i, 8, pos+i, 10);
					}*/
					if( i < dt_m3.length-1)
					{
						row.getCell(1).value = i+1;
						worksheet.mergeCells(pos_dtl+i, 2, pos_dtl+i, 3);
						row.getCell(2).alignment = { vertical: 'middle', horizontal: 'center' };
					
					}
                    row.getCell(2).value = dt_m3[i].BARCODE;
                    row.getCell(4).value = dt_m3[i].SIZE_CODE;
                    row.getCell(5).value = dt_m3[i].ATT01;
                    row.getCell(6).value = dt_m3[i].ATT02;
                    row.getCell(7).value = dt_m3[i].ATT03;
                    row.getCell(8).value = dt_m3[i].ATT04;
					row.getCell(9).value = dt_m3[i].ATT05;
                    row.getCell(10).value  =dt_m3[i].ATT06;
                    row.getCell(11).value =dt_m3[i].ATT07;
                    row.getCell(12).value =dt_m3[i].ATT08;
                    row.getCell(13).value =dt_m3[i].ATT09;
					
					/*row.getCell(13).value = dt_m3[i].ATT10;
                    row.getCell(14).value = dt_m3[i].ATT11;
                    row.getCell(15).value = dt_m3[i].ATT12;
                    row.getCell(16).value = dt_m3[i].ATT13;
					row.getCell(17).value = dt_m3[i].ATT14;
                    row.getCell(18).value  =dt_m3[i].ATT15;
                    row.getCell(19).value =dt_m3[i].ATT16;
                    row.getCell(20).value =dt_m3[i].ATT17;
                    row.getCell(21).value =dt_m3[i].ATT18;
					
					row.getCell(22).value = dt_m3[i].ATT19;
                    row.getCell(23).value = dt_m3[i].ATT20;
                    row.getCell(24).value = dt_m3[i].ATT21;
                    row.getCell(25).value = dt_m3[i].ATT22;
					row.getCell(26).value = dt_m3[i].ATT23;
                    row.getCell(27).value  =dt_m3[i].ATT24;
                    row.getCell(28).value =dt_m3[i].ATT25;
                    row.getCell(29).value =dt_m3[i].ATT26;
                    row.getCell(30).value =dt_m3[i].ATT27;
					
					row.getCell(31).value = dt_m3[i].ATT28;
                    row.getCell(32).value = dt_m3[i].ATT29;
                    row.getCell(33).value = dt_m3[i].ATT30;*/
					
					row.getCell(14).value = dt_m3[i].TOTAL;
                    row.getCell(15).value = dt_m3[i].G_TOTAL;
                    row.getCell(16).value = dt_m3[i].LOSS;
                    row.getCell(17).value = dt_m3[i].EXTRA;
                    row.getCell(18).value = dt_m3[i].PRINTED_NO;
                    row.getCell(19).value = dt_m3[i].REMAIN;
					row.getCell(20).value = dt_m3[i].PRINTED_TIME;
					
                }
                /********* Print file excel ********/
                const reportFile = Helpers.tmpPath(file_new);
                await workbook.xlsx.writeFile(reportFile);
                return response.attachment(reportFile, file_new)

            }
        }
        catch (e) {
            // Utils.Logger({ LVL: "error", MODULE: "Report", FUNC: "Picking_list", CONTENT: e.message }) 
            //return response.send(null);
            console.log(e)
            return response.send(Utils.response(false, e.message, null))
        }
    }
	//----------------------end-----china----anta----QR-------------------------------
	////=============BEGIN===DETAIL====BARCODE===NOT==QR==JUDAL==VL==========
	async rptswsoNK040_02_VL({ request, response, auth }) {
         try {
            /****************************** Get Param *********************************/

            let { para } = request.get(['para']);
            /********* Parse pram to json ********/
            var item = JSON.parse(para);
            const user = await auth.getUser();
            //var COMP_ID         = item.P_COMP_ID, COMP_NM = item.P_COMP_NM, COMP_TAX = item.P_COMP_TAX, COMP_ADD = item.P_COMP_ADD;
            const p_crt_by = user.USER_ID;
            const p_language = request.header("accept-language", "ENG");

            var file_nm = [item.P_FILE_NAME_NEW];
            var file_type = ".xlsx";
            var full_nm = file_nm + file_type;
            var file_new = file_nm + p_crt_by + file_type;
			//rpt_swso420__delivery
            var _resourcesPath = "report/sw/nk" + '/' + "rpt_swnk040_barcode_detail_v02_vl.xlsx"; 
            var _store = "SZ_SEL_SWNK040_EXPORT_MST2_NOCACHE";
            var _store2 = "SZ_SEL_SWNK040_EXPORT_H_NOCACHE";
            var _store3 = "SZ_SEL_SWNK040_EXPORT_NOCACHE";
            var _param = [item.p_company_pk,item.p_PartnerCD_NM,item.p_AccCD_NM,item.p_AccountType,item.p_month,item.p_factory_pk,item.p_month_to];
			
            /***************************** Return failded ****************************/
            if (!user) {
                return response.send(Utils.response(false, "Request failed!", null));
            }
            /****************************** Begin call store and write excell *********/
            else {
                /********* Call store  ***************/
                var dt_m  = await DBService.callProcCursor(_store, _param, p_language, p_crt_by);
                var dt_m2 = await DBService.callProcCursor(_store2, _param, p_language, p_crt_by);
                var dt_m3 = await DBService.callProcCursor(_store3, _param, p_language, p_crt_by);
                 
                /********* Read file excel ********/
                const templateFile = Helpers.resourcesPath(_resourcesPath);
                await workbook.xlsx.readFile(templateFile);
                var worksheet = workbook.getWorksheet(1);

                /********* Write file excel ********/
                //var row = worksheet.getRow(7);
               var pos = 13;
				var total_dtl_pos=dt_m3.length+14;
				
				if (dt_m.length > 0) {
					var row1 = worksheet.getRow(1);  
					row1.getCell(1).value = dt_m[0].TITLE_REPORT;
					
					var row2 = worksheet.getRow(3);  
					row2.getCell(3).value = dt_m[0].FACTORY_NAME;
					
					/*var row3 = worksheet.getRow(4);  
					row3.getCell(3).value = dt_m[0].ORDER_NO;
					
					var row4 = worksheet.getRow(5);  
					row4.getCell(3).value = dt_m[0].DPO;*/
					
					var row5 = worksheet.getRow(6);  
					row5.getCell(3).value = dt_m[0].GENDER;
					
					
                    var row7 = worksheet.getRow(7);  
					row7.getCell(7).value = dt_m[0].STYLE_NAME;
					
					var row8 = worksheet.getRow(8);
					row8.getCell(1).value = dt_m[0].STYLE_COLOR;
					row8.getCell(7).value = dt_m[0].ENGLISH_COLOR;
					
					//var row9 = worksheet.getRow(9);
					//row9.getCell(7).value = dt_m[0].IMPLEMENTATION_STANDARDS;
					
					var row10 = worksheet.getRow(10);
					row10.getCell(7).value = dt_m[0].RETAIL_PRICE;
					
					
					//worksheet.mergeCells(total_dtl_pos,7,total_dtl_pos,10);
					//var rowDeli_date = worksheet.getRow(total_dtl_pos);
					
					//rowDeli_date.height = 38.3; 
					//rowDeli_date.getCell(7).font  = { italic: false, bold: true, color: {argb:'000000'}, size:30, name: 'Calibri'};
					
					//rowDeli_date.getCell(7).value = dt_m[0].OGAC_DATE;
					
					
                }
 
               /* if (dt_m3.length > 1) {
                    worksheet.duplicateRow(pos, dt_m3.length-4, true);
                }*/
				var pos_01 = 12;
				for (var i = 0; i < dt_m3.length; i++) {
					var row = worksheet.getRow(pos_01+i);
					var row2 = worksheet.getRow(pos_01+i);
				if((i)%2!=0 && i< dt_m3.length-1)
					{
						
						console.log("a "+i%2);
						for (let k = 1; k <= 20; k++) 
						{
							row.getCell(k).fill = {type: "pattern", pattern: "solid", fgColor: { argb: 'FFDAB9'}};
							row.getCell(k).alignment = { vertical: 'middle', horizontal: 'center' };
							if(i>0 && i < dt_m3.length-1)
								{
									row.getCell(1).border = {left: {style:'medium', color: 'black'}};
									row.getCell(19).border = {left: {style:'medium', color: 'black'},right: {style:'medium', color: 'black'}}; 
									row.getCell(20).border = {right: {style:'medium', color: 'black'}};
								}
								
								/*if(k>2)
								{
									var _formatAmt = ('VND'=='VND'?'_(* #,##0_);_(* (#,##0);_(* "-"_);_(@_)':'_(* #,##0.00_);_(* (#,##0.00);_(* "-"_);_(@_)');
									
									row.getCell(k).numFmt  = _formatAmt;
								}*/
							 
						}
								
							
						//row.getCell(19).border = {left: {style:'medium', color: {argb:'A6A6A6'}},right: {style:'medium', color: {argb:'A6A6A6'}}}; 
						//row.getCell(20).border = {right: {style:'medium', color: {argb:'A6A6A6'}}}; 
						
					}
					else{
						
						if(i == dt_m3.length-1)
						{
							console.log("b "+i%2);
							for (let k2 = 1; k2 <= 20; k2++) 
							{
								row2.getCell(k2).border = {
															top: {style:'medium', color: 'black'},
															left: {style:'medium', color: 'black'},
															bottom: {style:'medium', color: 'black'},
															right: {style:'medium', color: 'black'}
														}; 
								row2.getCell(k2).alignment = { vertical: 'middle', horizontal: 'center' };
								row2.getCell(k2).font.bold  = true;	
							}
							
							
						}
						else
						{
							for (let k3 = 1; k3 <= 20; k3++) 
							{
								row.getCell(k3).alignment = { vertical: 'middle', horizontal: 'center' };
								
								//row.getCell(19).border = {left: {style:'solid', color: {argb:'A6A6A6'}},right: {style:'medium', color: {argb:'A6A6A6'}}};
								if(i>0 && i < dt_m3.length-1)
								{
									row.getCell(1).border = {left: {style:'medium', color: 'black'}};
									row.getCell(19).border = {left: {style:'medium', color: 'black'},right: {style:'medium', color: 'black'}}; 
									row.getCell(20).border = {right: {style:'medium', color: 'black'}};
								}
							}
							
						}
						//row.getCell(2).font = {  color: { argb: '000000'} };
						
					}
				}
                //worksheet.mergeCells(7, 2, 9, 2);
                //worksheet.mergeCells(pos-1, 8, pos-1, 10);
				
				
				var pos_dtl = 11;
                for (var i = 0; i < dt_m2.length; i++) {
					
                    var row = worksheet.getRow(pos_dtl+i);
					
					
					if(i>0 && i < dt_m2.length)
					{
						row.getCell(1).value = i-1;
						worksheet.mergeCells(pos_dtl+i, 2, pos_dtl+i, 3);
					
					}
                    row.getCell(2).value = dt_m2[i].BARCODE;
                    row.getCell(4).value = dt_m2[i].SIZE_CODE;
                    row.getCell(5).value = dt_m2[i].ATT01;
                    row.getCell(6).value = dt_m2[i].ATT02;
                    row.getCell(7).value = dt_m2[i].ATT03;
                    row.getCell(8).value = dt_m2[i].ATT04;
					row.getCell(9).value = dt_m2[i].ATT05;
                    row.getCell(10).value= dt_m2[i].ATT06;
                    row.getCell(11).value= dt_m2[i].ATT07;
                    row.getCell(12).value= dt_m2[i].ATT08;
                    row.getCell(13).value= dt_m2[i].ATT09;
					
					row.getCell(14).value = dt_m2[i].TOTAL;
                    row.getCell(15).value = dt_m2[i].G_TOTAL;
                    row.getCell(16).value = dt_m2[i].LOSS;
                    row.getCell(17).value = dt_m2[i].EXTRA;
                    row.getCell(18).value = dt_m2[i].PRINTED_NO;
                    row.getCell(19).value = dt_m2[i].REMAIN;
					row.getCell(20).value = dt_m2[i].PRINTED_TIME;
					
                }
//---------------------------------------------------------------------------------------				
				var pos_dtl = 12;
                for (var i = 0; i < dt_m3.length; i++) {
					
                    var row = worksheet.getRow(pos_dtl+i);
					
					/*if(i >1)
					{
						if(dt_m3[i-1].CUST_NAME_ENG==dt_m3[i].CUST_NAME_ENG)
						{
							worksheet.mergeCells(pos-1, 2, pos, 2);
						}
						//worksheet.mergeCells(pos+i, 8, pos+i, 10);
					}*/
					if( i < dt_m3.length-1)
					{
						row.getCell(1).value = i+1;
						worksheet.mergeCells(pos_dtl+i, 2, pos_dtl+i, 3);
						row.getCell(2).alignment = { vertical: 'middle', horizontal: 'center' };
					
					}
                    row.getCell(2).value = dt_m3[i].BARCODE;
                    row.getCell(4).value = dt_m3[i].SIZE_CODE;
                    row.getCell(5).value = dt_m3[i].ATT01;
                    row.getCell(6).value = dt_m3[i].ATT02;
                    row.getCell(7).value = dt_m3[i].ATT03;
                    row.getCell(8).value = dt_m3[i].ATT04;
					row.getCell(9).value = dt_m3[i].ATT05;
                    row.getCell(10).value  =dt_m3[i].ATT06;
                    row.getCell(11).value =dt_m3[i].ATT07;
                    row.getCell(12).value =dt_m3[i].ATT08;
                    row.getCell(13).value =dt_m3[i].ATT09;
					
					/*row.getCell(13).value = dt_m3[i].ATT10;
                    row.getCell(14).value = dt_m3[i].ATT11;
                    row.getCell(15).value = dt_m3[i].ATT12;
                    row.getCell(16).value = dt_m3[i].ATT13;
					row.getCell(17).value = dt_m3[i].ATT14;
                    row.getCell(18).value  =dt_m3[i].ATT15;
                    row.getCell(19).value =dt_m3[i].ATT16;
                    row.getCell(20).value =dt_m3[i].ATT17;
                    row.getCell(21).value =dt_m3[i].ATT18;
					
					row.getCell(22).value = dt_m3[i].ATT19;
                    row.getCell(23).value = dt_m3[i].ATT20;
                    row.getCell(24).value = dt_m3[i].ATT21;
                    row.getCell(25).value = dt_m3[i].ATT22;
					row.getCell(26).value = dt_m3[i].ATT23;
                    row.getCell(27).value  =dt_m3[i].ATT24;
                    row.getCell(28).value =dt_m3[i].ATT25;
                    row.getCell(29).value =dt_m3[i].ATT26;
                    row.getCell(30).value =dt_m3[i].ATT27;
					
					row.getCell(31).value = dt_m3[i].ATT28;
                    row.getCell(32).value = dt_m3[i].ATT29;
                    row.getCell(33).value = dt_m3[i].ATT30;*/
					
					row.getCell(14).value = dt_m3[i].TOTAL;
                    row.getCell(15).value = dt_m3[i].G_TOTAL;
                    row.getCell(16).value = dt_m3[i].LOSS;
                    row.getCell(17).value = dt_m3[i].EXTRA;
                    row.getCell(18).value = dt_m3[i].PRINTED_NO;
                    row.getCell(19).value = dt_m3[i].REMAIN;
					row.getCell(20).value = dt_m3[i].PRINTED_TIME;
					
                }
                /********* Print file excel ********/
                const reportFile = Helpers.tmpPath(file_new);
                await workbook.xlsx.writeFile(reportFile);
                return response.attachment(reportFile, file_new)

            }
        }
        catch (e) {
            // Utils.Logger({ LVL: "error", MODULE: "Report", FUNC: "Picking_list", CONTENT: e.message }) 
            //return response.send(null);
            console.log(e)
            return response.send(Utils.response(false, e.message, null))
        }
    }
	//=============END===DETAIL====BARCODE===NOT==QR==JUDAL==VL==========
}

module.exports = rptswso420;