import { stubString } from "lodash-es";
import moment from "moment";

let _1031160 = {
    
    
    print: async (that, reportInfo, p_search,salary_period) => {

        let p_param = p_search;
        // let p_tco_company_pk = [p_search[0]];
        let month = p_search[7];
        let p_month= (moment(month).format("MMM")) + ' ' + month.substr(0,4);
        p_month =  p_month.toUpperCase();
        
        let salary_period_from = salary_period[0];
        salary_period_from = salary_period_from ? salary_period_from.substr(6,2) +'/' + salary_period_from.substr(4,2)+ '/' + salary_period_from.substr(0,4) : "";
        let salary_period_to = salary_period[1];
        salary_period_to = salary_period_to ? salary_period_to.substr(6,2) +'/' + salary_period_to.substr(4,2)+ '/' + salary_period_to.substr(0,4) : "";
       

        let excel = [];
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_extension = reportInfo.EXTENSION;
        let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;
        let reportHeader = {};
        reportHeader = {
            P_MONTH:p_month,
            USER_NAME: that.user.USER_NAME,
            PERIOD_FROM:salary_period_from,
            PERIOD_TO: salary_period_to
          };


        switch (report_no) {
            case "01": {
                excel = [
                    {
                        sheet: 1,
                        insertRange: [
                            { range: "A1:CL3", data: reportHeader },//header
                            // { range: "A1:M26", proc: "hr_rpt_1031100_company_info", params: [p_tco_com_pk,p_year], imageColumns: [], stringColumns: []},
                        ],
                        insertRows: [
                            {   
                              startRow: 6, proc: "HR_1031160_EMP_PAYROLL", params: p_param, dateColumns: [] , stringColumns: [],
                              total:[                          
                                      {   column: null, isDisplay: true, type: "SUM", text: "TỔNG CỘNG", isMerge: true, isGrandTotal: true , font: {  size: 15, bold: true } , merge: { from: 1, to: 5 }  
                                       }, 
                                    ]
                            }
                          ],

                    },
                ];
                break;
            }

            // case "02": {
            //     excel = [
            //         {
            //             sheet: 1,
            //             insertRange: [
            //                  { range: "A1:R50", proc: "HR_1031160_T_PAYSLIP_P2", params: [p_tco_com_pk,p_year], imageColumns: [], stringColumns: []},
            //             ],
            //             // insertRange2: [ { range: "A1:R50", pageBreak: true, dataPerPage: 1, 
            //             //                 proc: "hr_rpt_1031100_pit_cert", params: [p_tco_com_pk,p_year], dateColumns: [] , stringColumns: [],
            //             //                 }, 
            //             //              ],
            //         },
            //     ];
            //     hr_rpt_1031100_pit_cert
            //     break;
            // }

            case "03":{
                excel = [
                    {
                        sheet: 1,
                        insertRange: [
                            { range: "A1:AN68", data: reportHeader },//header
                            { range: "A1:AN68", proc: "HR_1031160_I_PAYSLIP_P1", params: p_param , imageColumns: [], stringColumns: []},
                        ],
                    },
                ];
                break;
            }

        }

        if(!report_path) {
            that.showNotification(
                "danger",
                that.$t("please_select_report"),
                "",
                4000
                );
            return;
            }

            that.isProcessing = true;

            const res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
            
            if(res && res.size > 0){
            that._ExcelSaveAs(res, report_name); 
            } else {
            that.showNotification( "danger", that.$t("fail_to_export_report"), "", 4000 );
            }
            that.isProcessing = false;
 
    },


    /////////////////////

    print1: async (that, reportInfo, p_search,salary_period) => {
    
        let p_param = p_search;
        let p_tco_company_pk = [p_search[0]];
        let excel = [];
        let p_month = p_search[13];
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_extension = reportInfo.EXTENSION;
        let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;
        let reportHeader = {};
        reportHeader = {
            P_MONTH:p_month,
            USER_NAME: that.user.USER_NAME,
          };

        switch (report_no) {
            case "02": {     
                excel = null;
                let exceljs =  require("@/plugins/exceljs.js");
                if(!!exceljs) {
                    exceljs = exceljs.default;
                }
        
                await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
                let worksheet = exceljs.worksheet();

                const dsoMaster = {
                    type: 'grid',
                    selpro: 'HR_1031160_T_PAYSLIP_P2',
                    para: p_param
                };

                let dataMaster = await that._dsoCall(dsoMaster, 'select', false);                
                // let l= [{code: '100'}];
                // if (l.length > 0) {   
                if (dataMaster.length > 0) { 
                    let _startRow = 1;
                    let _startCol = 1; // col A
                    let _endRow = 69;
                    let _endCol = 17 //col R
        
                    let _rowCount = _endRow - _startRow + 1
                   
                    let mod=0;
                    let page=1;
                    let tmpIdx = 0;
                    let count_person =1;
                    let prevMaster="";
                    let currMaster="";
                    
        
                    //copy trc
                    for (let i = 0; i < dataMaster.length; i++) {
                    // for (let i = 0; i < l.length; i++) {
                        
                        if (count_person ==4) 
                                {   page=page+1;  
                                    tmpIdx = tmpIdx +1;
                                    count_person =1;

                                    for (let j = 0; j < _rowCount; j++) {
                                        let _sourceRow = _startRow + j + ((tmpIdx-1) * _rowCount);
                                        let _targetRow = _startRow + j + (tmpIdx * _rowCount);
        
                                        exceljs.copyRow(_targetRow, _sourceRow, 'c');   
                                    }
                                    
                                    worksheet.getRow(tmpIdx * _rowCount).addPageBreak();
                                 }

                            currMaster = dataMaster[i];
                            let tmpData = {...currMaster};

                            let _Row1 = 1 + (tmpIdx * _rowCount);
                            let _Row2 = 2 + (tmpIdx * _rowCount);
                            let _Row3 = 3 + (tmpIdx * _rowCount);
                            let _Row4 = 4 + (tmpIdx * _rowCount);
                            let _Row6 = 6 + (tmpIdx * _rowCount);
                            let _Row7 = 7 + (tmpIdx * _rowCount);
                            let _Row8 = 8 + (tmpIdx * _rowCount);
                            let _Row9 = 9 + (tmpIdx * _rowCount);
                            let _Row10 = 10 + (tmpIdx * _rowCount);
                            let _Row11 = 11 + (tmpIdx * _rowCount);
                            let _Row12 = 12 + (tmpIdx * _rowCount);
                            let _Row13 = 13 + (tmpIdx * _rowCount);
                            let _Row14 = 14 + (tmpIdx * _rowCount);
                            let _Row15 = 15 + (tmpIdx * _rowCount);
                            let _Row16 = 16 + (tmpIdx * _rowCount);
                            let _Row17 = 17 + (tmpIdx * _rowCount);
                            let _Row18 = 18 + (tmpIdx * _rowCount);
                            let _Row19 = 19 + (tmpIdx * _rowCount);
                            let _Row20 = 20 + (tmpIdx * _rowCount);
                            let _Row21 = 21 + (tmpIdx * _rowCount);
                            let _Row22 = 22 + (tmpIdx * _rowCount);
                            let _Row23 = 23 + (tmpIdx * _rowCount);
                            let _Row24 = 24 + (tmpIdx * _rowCount);
                            let _Row25 = 25 + (tmpIdx * _rowCount);
                            let _Row26 = 26 + (tmpIdx * _rowCount);
                            let _Row28 = 28 + (tmpIdx * _rowCount);
                            let _Row30 = 30 + (tmpIdx * _rowCount);
                            let _Row32 = 32 + (tmpIdx * _rowCount);
                            let _Row34 = 34 + (tmpIdx * _rowCount);
                            let _Row37 = 37 + (tmpIdx * _rowCount);
                            let _Row38 = 38 + (tmpIdx * _rowCount);
                            let _Row39 = 39 + (tmpIdx * _rowCount);
                            let _Row40 = 40 + (tmpIdx * _rowCount);
                            let _Row41 = 41 + (tmpIdx * _rowCount);
                            let _Row42 = 42 + (tmpIdx * _rowCount);
                            let _Row43 = 43 + (tmpIdx * _rowCount);
                            let _Row44 = 44 + (tmpIdx * _rowCount);
                            let _Row45 = 45 + (tmpIdx * _rowCount);
                            let _Row46 = 46 + (tmpIdx * _rowCount);
                            let _Row49 = 49 + (tmpIdx * _rowCount);
                            let _Row50 = 50 + (tmpIdx * _rowCount);
                            let _Row51 = 51 + (tmpIdx * _rowCount);
                            let _Row52 = 52 + (tmpIdx * _rowCount);
                            let _Row53 = 53 + (tmpIdx * _rowCount);
                            let _Row54 = 54 + (tmpIdx * _rowCount);
                            let _Row55 = 55 + (tmpIdx * _rowCount);
                            let _Row57 = 57 + (tmpIdx * _rowCount);
                            let _Row58 = 58 + (tmpIdx * _rowCount);
                            let _Row59 = 59 + (tmpIdx * _rowCount);
                            let _Row60 = 60 + (tmpIdx * _rowCount);
                            let _Row61 = 61 + (tmpIdx * _rowCount);
                            let _Row62 = 62 + (tmpIdx * _rowCount);
                            let _Row63 = 63 + (tmpIdx * _rowCount);
                            let _Row66 = 66 + (tmpIdx * _rowCount);
                            
                            worksheet.unMergeCells(`B${_Row2}: L${_Row2}`);
                            worksheet.mergeCells(`B${_Row2}: L${_Row2}`);  
                            worksheet.unMergeCells(`O${_Row2}: Y${_Row2}`);
                            worksheet.mergeCells(`O${_Row2}: Y${_Row2}`);  
                            worksheet.unMergeCells(`AB${_Row2}: AL${_Row2}`);
                            worksheet.mergeCells(`AB${_Row2}: AL${_Row2}`); 

                            worksheet.unMergeCells(`B${_Row3}: K${_Row3}`);
                            worksheet.mergeCells(`B${_Row3}: K${_Row3}`); 
                            worksheet.unMergeCells(`O${_Row3}: X${_Row3}`);
                            worksheet.mergeCells(`O${_Row3}: X${_Row3}`); 
                            worksheet.unMergeCells(`AB${_Row3}: AK${_Row3}`);
                            worksheet.mergeCells(`AB${_Row3}: AK${_Row3}`); 

                            worksheet.unMergeCells(`B${_Row4}: E${_Row4}`);
                            worksheet.mergeCells(`B${_Row4}: E${_Row4}`); 
                            worksheet.unMergeCells(`O${_Row4}: R${_Row4}`);
                            worksheet.mergeCells(`O${_Row4}: R${_Row4}`); 
                            worksheet.unMergeCells(`AB${_Row4}: AE${_Row4}`);
                            worksheet.mergeCells(`AB${_Row4}: AE${_Row4}`); 

                            worksheet.unMergeCells(`B${_Row6}: D${_Row6}`);
                            worksheet.mergeCells(`B${_Row6}: D${_Row6}`); 
                            worksheet.unMergeCells(`B${_Row7}: D${_Row7}`);
                            worksheet.mergeCells(`B${_Row7}: D${_Row7}`); 
                            worksheet.unMergeCells(`B${_Row8}: D${_Row8}`);
                            worksheet.mergeCells(`B${_Row8}: D${_Row8}`); 
                            worksheet.unMergeCells(`B${_Row9}: D${_Row9}`);
                            worksheet.mergeCells(`B${_Row9}: D${_Row9}`); 
                            worksheet.unMergeCells(`B${_Row10}: D${_Row10}`);
                            worksheet.mergeCells(`B${_Row10}: D${_Row10}`); 
                            worksheet.unMergeCells(`B${_Row11}: D${_Row11}`);
                            worksheet.mergeCells(`B${_Row11}: D${_Row11}`); 
                            worksheet.unMergeCells(`B${_Row12}: D${_Row12}`);
                            worksheet.mergeCells(`B${_Row12}: D${_Row12}`); 
                            worksheet.unMergeCells(`B${_Row13}: D${_Row13}`);
                            worksheet.mergeCells(`B${_Row13}: D${_Row13}`); 
                            worksheet.unMergeCells(`B${_Row14}: D${_Row14}`);
                            worksheet.mergeCells(`B${_Row14}: D${_Row14}`); 
                            worksheet.unMergeCells(`B${_Row15}: D${_Row15}`);
                            worksheet.mergeCells(`B${_Row15}: D${_Row15}`); 
                            worksheet.unMergeCells(`B${_Row16}: D${_Row16}`);
                            worksheet.mergeCells(`B${_Row16}: D${_Row16}`); 
                            worksheet.unMergeCells(`B${_Row17}: D${_Row17}`);
                            worksheet.mergeCells(`B${_Row17}: D${_Row17}`); 
                            worksheet.unMergeCells(`B${_Row18}: D${_Row18}`);
                            worksheet.mergeCells(`B${_Row18}: D${_Row18}`); 

                            worksheet.unMergeCells(`O${_Row6}: Q${_Row6}`);
                            worksheet.mergeCells(`O${_Row6}: Q${_Row6}`); 
                            worksheet.unMergeCells(`O${_Row7}: Q${_Row7}`);
                            worksheet.mergeCells(`O${_Row7}: Q${_Row7}`); 
                            worksheet.unMergeCells(`O${_Row8}: Q${_Row8}`);
                            worksheet.mergeCells(`O${_Row8}: Q${_Row8}`); 
                            worksheet.unMergeCells(`O${_Row9}: Q${_Row9}`);
                            worksheet.mergeCells(`O${_Row9}: Q${_Row9}`); 
                            worksheet.unMergeCells(`O${_Row10}: Q${_Row10}`);
                            worksheet.mergeCells(`O${_Row10}: Q${_Row10}`); 
                            worksheet.unMergeCells(`O${_Row11}: Q${_Row11}`);
                            worksheet.mergeCells(`O${_Row11}: Q${_Row11}`); 
                            worksheet.unMergeCells(`O${_Row12}: Q${_Row12}`);
                            worksheet.mergeCells(`O${_Row12}: Q${_Row12}`); 
                            worksheet.unMergeCells(`O${_Row13}: Q${_Row13}`);
                            worksheet.mergeCells(`O${_Row13}: Q${_Row13}`); 
                            worksheet.unMergeCells(`O${_Row14}: Q${_Row14}`);
                            worksheet.mergeCells(`O${_Row14}: Q${_Row14}`); 
                            worksheet.unMergeCells(`O${_Row15}: Q${_Row15}`);
                            worksheet.mergeCells(`O${_Row15}: Q${_Row15}`); 
                            worksheet.unMergeCells(`O${_Row16}: Q${_Row16}`);
                            worksheet.mergeCells(`O${_Row16}: Q${_Row16}`); 
                            worksheet.unMergeCells(`O${_Row17}: Q${_Row17}`);
                            worksheet.mergeCells(`O${_Row17}: Q${_Row17}`); 
                            worksheet.unMergeCells(`O${_Row18}: Q${_Row18}`);
                            worksheet.mergeCells(`O${_Row18}: Q${_Row18}`); 

                            worksheet.unMergeCells(`AB${_Row6}: AD${_Row6}`);
                            worksheet.mergeCells(`AB${_Row6}: AD${_Row6}`);
                            worksheet.unMergeCells(`AB${_Row7}: AD${_Row7}`);
                            worksheet.mergeCells(`AB${_Row7}: AD${_Row7}`); 
                            worksheet.unMergeCells(`AB${_Row8}: AD${_Row8}`);
                            worksheet.mergeCells(`AB${_Row8}: AD${_Row8}`); 
                            worksheet.unMergeCells(`AB${_Row9}: AD${_Row9}`);
                            worksheet.mergeCells(`AB${_Row9}: AD${_Row9}`); 
                            worksheet.unMergeCells(`AB${_Row10}: AD${_Row10}`);
                            worksheet.mergeCells(`AB${_Row10}: AD${_Row10}`); 
                            worksheet.unMergeCells(`AB${_Row11}: AD${_Row11}`);
                            worksheet.mergeCells(`AB${_Row11}: AD${_Row11}`); 
                            worksheet.unMergeCells(`AB${_Row12}: AD${_Row12}`);
                            worksheet.mergeCells(`AB${_Row12}: AD${_Row12}`); 
                            worksheet.unMergeCells(`AB${_Row13}: AD${_Row13}`);
                            worksheet.mergeCells(`AB${_Row13}: AD${_Row13}`); 
                            worksheet.unMergeCells(`AB${_Row14}: AD${_Row14}`);
                            worksheet.mergeCells(`AB${_Row14}: AD${_Row14}`); 
                            worksheet.unMergeCells(`AB${_Row15}: AD${_Row15}`);
                            worksheet.mergeCells(`AB${_Row15}: AD${_Row15}`); 
                            worksheet.unMergeCells(`AB${_Row16}: AD${_Row16}`);
                            worksheet.mergeCells(`AB${_Row16}: AD${_Row16}`); 
                            worksheet.unMergeCells(`AB${_Row17}: AD${_Row17}`);
                            worksheet.mergeCells(`AB${_Row17}: AD${_Row17}`); 
                            worksheet.unMergeCells(`AB${_Row18}: AD${_Row18}`);
                            worksheet.mergeCells(`AB${_Row18}: AD${_Row18}`);                             

                            worksheet.unMergeCells(`F${_Row12}: I${_Row12}`);
                            worksheet.mergeCells(`F${_Row12}: I${_Row12}`); 
                            worksheet.unMergeCells(`F${_Row13}: I${_Row13}`);
                            worksheet.mergeCells(`F${_Row13}: I${_Row13}`); 
                            worksheet.unMergeCells(`F${_Row14}: I${_Row14}`);
                            worksheet.mergeCells(`F${_Row14}: I${_Row14}`); 
                            worksheet.unMergeCells(`F${_Row15}: I${_Row15}`);
                            worksheet.mergeCells(`F${_Row15}: I${_Row15}`); 
                            worksheet.unMergeCells(`F${_Row16}: I${_Row16}`);
                            worksheet.mergeCells(`F${_Row16}: I${_Row16}`); 
                            worksheet.unMergeCells(`F${_Row17}: I${_Row17}`);
                            worksheet.mergeCells(`F${_Row17}: I${_Row17}`); 
                            worksheet.unMergeCells(`F${_Row18}: I${_Row18}`);
                            worksheet.mergeCells(`F${_Row18}: I${_Row18}`); 

                            worksheet.unMergeCells(`S${_Row12}: U${_Row12}`);
                            worksheet.mergeCells(`S${_Row12}: U${_Row12}`); 
                            worksheet.unMergeCells(`S${_Row13}: U${_Row13}`);
                            worksheet.mergeCells(`S${_Row13}: U${_Row13}`); 
                            worksheet.unMergeCells(`S${_Row14}: U${_Row14}`);
                            worksheet.mergeCells(`S${_Row14}: U${_Row14}`); 
                            worksheet.unMergeCells(`S${_Row15}: U${_Row15}`);
                            worksheet.mergeCells(`S${_Row15}: U${_Row15}`); 
                            worksheet.unMergeCells(`S${_Row16}: U${_Row16}`);
                            worksheet.mergeCells(`S${_Row16}: U${_Row16}`); 
                            worksheet.unMergeCells(`S${_Row17}: U${_Row17}`);
                            worksheet.mergeCells(`S${_Row17}: U${_Row17}`); 
                            worksheet.unMergeCells(`S${_Row18}: U${_Row18}`);
                            worksheet.mergeCells(`S${_Row18}: U${_Row18}`); 

                            worksheet.unMergeCells(`AF${_Row12}: AI${_Row12}`);
                            worksheet.mergeCells(`AF${_Row12}: AI${_Row12}`); 
                            worksheet.unMergeCells(`AF${_Row13}: AI${_Row13}`);
                            worksheet.mergeCells(`AF${_Row13}: AI${_Row13}`); 
                            worksheet.unMergeCells(`AF${_Row14}: AI${_Row14}`);
                            worksheet.mergeCells(`AF${_Row14}: AI${_Row14}`); 
                            worksheet.unMergeCells(`AF${_Row15}: AI${_Row15}`);
                            worksheet.mergeCells(`AF${_Row15}: AI${_Row15}`); 
                            worksheet.unMergeCells(`AF${_Row16}: AI${_Row16}`);
                            worksheet.mergeCells(`AF${_Row16}: AI${_Row16}`); 
                            worksheet.unMergeCells(`AF${_Row17}: AI${_Row17}`);
                            worksheet.mergeCells(`AF${_Row17}: AI${_Row17}`); 
                            worksheet.unMergeCells(`AF${_Row18}: AI${_Row18}`);
                            worksheet.mergeCells(`AF${_Row18}: AI${_Row18}`); 

                            worksheet.unMergeCells(`J${_Row20}: K${_Row20}`);
                            worksheet.mergeCells(`J${_Row20}: K${_Row20}`); 
                            worksheet.unMergeCells(`W${_Row20}: X${_Row20}`);
                            worksheet.mergeCells(`W${_Row20}: X${_Row20}`); 
                            worksheet.unMergeCells(`AJ${_Row20}: AK${_Row20}`);
                            worksheet.mergeCells(`AJ${_Row20}: AK${_Row20}`); 

                            worksheet.unMergeCells(`J${_Row21}: K${_Row21}`);
                            worksheet.mergeCells(`J${_Row21}: K${_Row21}`); 
                            worksheet.unMergeCells(`W${_Row21}: X${_Row21}`);
                            worksheet.mergeCells(`W${_Row21}: X${_Row21}`); 
                            worksheet.unMergeCells(`AJ${_Row21}: AK${_Row21}`);
                            worksheet.mergeCells(`AJ${_Row21}: AK${_Row21}`); 

                            worksheet.unMergeCells(`J${_Row23}: K${_Row23}`);
                            worksheet.mergeCells(`J${_Row23}: K${_Row23}`); 
                            worksheet.unMergeCells(`W${_Row23}: X${_Row23}`);
                            worksheet.mergeCells(`W${_Row23}: X${_Row23}`); 
                            worksheet.unMergeCells(`AJ${_Row23}: AK${_Row23}`);
                            worksheet.mergeCells(`AJ${_Row23}: AK${_Row23}`); 

                            worksheet.unMergeCells(`J${_Row24}: K${_Row24}`);
                            worksheet.mergeCells(`J${_Row24}: K${_Row24}`); 
                            worksheet.unMergeCells(`W${_Row24}: X${_Row24}`);
                            worksheet.mergeCells(`W${_Row24}: X${_Row24}`); 
                            worksheet.unMergeCells(`AJ${_Row24}: AK${_Row24}`);
                            worksheet.mergeCells(`AJ${_Row24}: AK${_Row24}`); 

                            worksheet.unMergeCells(`J${_Row25}: K${_Row25}`);
                            worksheet.mergeCells(`J${_Row25}: K${_Row25}`); 
                            worksheet.unMergeCells(`W${_Row25}: X${_Row25}`);
                            worksheet.mergeCells(`W${_Row25}: X${_Row25}`); 
                            worksheet.unMergeCells(`AJ${_Row25}: AK${_Row25}`);
                            worksheet.mergeCells(`AJ${_Row25}: AK${_Row25}`); 

                            worksheet.unMergeCells(`J${_Row26}: K${_Row26}`);
                            worksheet.mergeCells(`J${_Row26}: K${_Row26}`); 
                            worksheet.unMergeCells(`W${_Row26}: X${_Row26}`);
                            worksheet.mergeCells(`W${_Row26}: X${_Row26}`); 
                            worksheet.unMergeCells(`AJ${_Row26}: AK${_Row26}`);
                            worksheet.mergeCells(`AJ${_Row26}: AK${_Row26}`); 

                            worksheet.unMergeCells(`J${_Row28}: K${_Row28}`);
                            worksheet.mergeCells(`J${_Row28}: K${_Row28}`); 
                            worksheet.unMergeCells(`W${_Row28}: X${_Row28}`);
                            worksheet.mergeCells(`W${_Row28}: X${_Row28}`); 
                            worksheet.unMergeCells(`AJ${_Row28}: AK${_Row28}`);
                            worksheet.mergeCells(`AJ${_Row28}: AK${_Row28}`); 

                            worksheet.unMergeCells(`J${_Row30}: K${_Row30}`);
                            worksheet.mergeCells(`J${_Row30}: K${_Row30}`); 
                            worksheet.unMergeCells(`W${_Row30}: X${_Row30}`);
                            worksheet.mergeCells(`W${_Row30}: X${_Row30}`); 
                            worksheet.unMergeCells(`AJ${_Row30}: AK${_Row30}`);
                            worksheet.mergeCells(`AJ${_Row30}: AK${_Row30}`); 

                            worksheet.unMergeCells(`J${_Row32}: K${_Row32}`);
                            worksheet.mergeCells(`J${_Row32}: K${_Row32}`); 
                            worksheet.unMergeCells(`W${_Row32}: X${_Row32}`);
                            worksheet.mergeCells(`W${_Row32}: X${_Row32}`); 
                            worksheet.unMergeCells(`AJ${_Row32}: AK${_Row32}`);
                            worksheet.mergeCells(`AJ${_Row32}: AK${_Row32}`); 

                            worksheet.unMergeCells(`J${_Row34}: K${_Row34}`);
                            worksheet.mergeCells(`J${_Row34}: K${_Row34}`); 
                            worksheet.unMergeCells(`W${_Row34}: X${_Row34}`);
                            worksheet.mergeCells(`W${_Row34}: X${_Row34}`); 
                            worksheet.unMergeCells(`AJ${_Row34}: AK${_Row34}`);
                            worksheet.mergeCells(`AJ${_Row34}: AK${_Row34}`); 

                            worksheet.unMergeCells(`J${_Row37}: K${_Row37}`);
                            worksheet.mergeCells(`J${_Row37}: K${_Row37}`); 
                            worksheet.unMergeCells(`W${_Row37}: X${_Row37}`);
                            worksheet.mergeCells(`W${_Row37}: X${_Row37}`); 
                            worksheet.unMergeCells(`AJ${_Row37}: AK${_Row37}`);
                            worksheet.mergeCells(`AJ${_Row37}: AK${_Row37}`); 

                            worksheet.unMergeCells(`J${_Row38}: K${_Row38}`);
                            worksheet.mergeCells(`J${_Row38}: K${_Row38}`); 
                            worksheet.unMergeCells(`W${_Row38}: X${_Row38}`);
                            worksheet.mergeCells(`W${_Row38}: X${_Row38}`); 
                            worksheet.unMergeCells(`AJ${_Row38}: AK${_Row38}`);
                            worksheet.mergeCells(`AJ${_Row38}: AK${_Row38}`); 

                            worksheet.unMergeCells(`J${_Row41}: K${_Row41}`);
                            worksheet.mergeCells(`J${_Row41}: K${_Row41}`); 
                            worksheet.unMergeCells(`W${_Row41}: X${_Row41}`);
                            worksheet.mergeCells(`W${_Row41}: X${_Row41}`); 
                            worksheet.unMergeCells(`AJ${_Row41}: AK${_Row41}`);
                            worksheet.mergeCells(`AJ${_Row41}: AK${_Row41}`); 

                            worksheet.unMergeCells(`J${_Row42}: K${_Row42}`);
                            worksheet.mergeCells(`J${_Row42}: K${_Row42}`); 
                            worksheet.unMergeCells(`W${_Row42}: X${_Row42}`);
                            worksheet.mergeCells(`W${_Row42}: X${_Row42}`); 
                            worksheet.unMergeCells(`AJ${_Row42}: AK${_Row42}`);
                            worksheet.mergeCells(`AJ${_Row42}: AK${_Row42}`); 

                            worksheet.unMergeCells(`J${_Row43}: K${_Row43}`);
                            worksheet.mergeCells(`J${_Row43}: K${_Row43}`); 
                            worksheet.unMergeCells(`W${_Row43}: X${_Row43}`);
                            worksheet.mergeCells(`W${_Row43}: X${_Row43}`); 
                            worksheet.unMergeCells(`AJ${_Row43}: AK${_Row43}`);
                            worksheet.mergeCells(`AJ${_Row43}: AK${_Row43}`); 

                            worksheet.unMergeCells(`J${_Row44}: K${_Row44}`);
                            worksheet.mergeCells(`J${_Row44}: K${_Row44}`); 
                            worksheet.unMergeCells(`W${_Row44}: X${_Row44}`);
                            worksheet.mergeCells(`W${_Row44}: X${_Row44}`); 
                            worksheet.unMergeCells(`AJ${_Row44}: AK${_Row44}`);
                            worksheet.mergeCells(`AJ${_Row44}: AK${_Row44}`); 

                            worksheet.unMergeCells(`J${_Row45}: K${_Row45}`);
                            worksheet.mergeCells(`J${_Row45}: K${_Row45}`); 
                            worksheet.unMergeCells(`W${_Row45}: X${_Row45}`);
                            worksheet.mergeCells(`W${_Row45}: X${_Row45}`); 
                            worksheet.unMergeCells(`AJ${_Row45}: AK${_Row45}`);
                            worksheet.mergeCells(`AJ${_Row45}: AK${_Row45}`); 

                            worksheet.unMergeCells(`I${_Row46}: K${_Row46}`);
                            worksheet.mergeCells(`I${_Row46}: K${_Row46}`); 
                            worksheet.unMergeCells(`V${_Row46}: X${_Row46}`);
                            worksheet.mergeCells(`V${_Row46}: X${_Row46}`); 
                            worksheet.unMergeCells(`AI${_Row46}: AK${_Row46}`);
                            worksheet.mergeCells(`AI${_Row46}: AK${_Row46}`); 

                            worksheet.unMergeCells(`I${_Row49}: K${_Row49}`);
                            worksheet.mergeCells(`I${_Row49}: K${_Row49}`); 
                            worksheet.unMergeCells(`V${_Row49}: X${_Row49}`);
                            worksheet.mergeCells(`V${_Row49}: X${_Row49}`); 
                            worksheet.unMergeCells(`AI${_Row49}: AK${_Row49}`);
                            worksheet.mergeCells(`AI${_Row49}: AK${_Row49}`); 

                            worksheet.unMergeCells(`I${_Row50}: K${_Row50}`);
                            worksheet.mergeCells(`I${_Row50}: K${_Row50}`); 
                            worksheet.unMergeCells(`V${_Row50}: X${_Row50}`);
                            worksheet.mergeCells(`V${_Row50}: X${_Row50}`); 
                            worksheet.unMergeCells(`AI${_Row50}: AK${_Row50}`);
                            worksheet.mergeCells(`AI${_Row50}: AK${_Row50}`); 

                            worksheet.unMergeCells(`I${_Row51}: K${_Row51}`);
                            worksheet.mergeCells(`I${_Row51}: K${_Row51}`); 
                            worksheet.unMergeCells(`V${_Row51}: X${_Row51}`);
                            worksheet.mergeCells(`V${_Row51}: X${_Row51}`); 
                            worksheet.unMergeCells(`AI${_Row51}: AK${_Row51}`);
                            worksheet.mergeCells(`AI${_Row51}: AK${_Row51}`);

                            worksheet.unMergeCells(`I${_Row52}: K${_Row52}`);
                            worksheet.mergeCells(`I${_Row52}: K${_Row52}`); 
                            worksheet.unMergeCells(`V${_Row52}: X${_Row52}`);
                            worksheet.mergeCells(`V${_Row52}: X${_Row52}`); 
                            worksheet.unMergeCells(`AI${_Row52}: AK${_Row52}`);
                            worksheet.mergeCells(`AI${_Row52}: AK${_Row52}`);

                            worksheet.unMergeCells(`I${_Row53}: K${_Row53}`);
                            worksheet.mergeCells(`I${_Row53}: K${_Row53}`); 
                            worksheet.unMergeCells(`V${_Row53}: X${_Row53}`);
                            worksheet.mergeCells(`V${_Row53}: X${_Row53}`); 
                            worksheet.unMergeCells(`AI${_Row53}: AK${_Row53}`);
                            worksheet.mergeCells(`AI${_Row53}: AK${_Row53}`);

                            worksheet.unMergeCells(`I${_Row54}: K${_Row54}`);
                            worksheet.mergeCells(`I${_Row54}: K${_Row54}`); 
                            worksheet.unMergeCells(`V${_Row54}: X${_Row54}`);
                            worksheet.mergeCells(`V${_Row54}: X${_Row54}`); 
                            worksheet.unMergeCells(`AI${_Row54}: AK${_Row54}`);
                            worksheet.mergeCells(`AI${_Row54}: AK${_Row54}`);

                            worksheet.unMergeCells(`I${_Row55}: K${_Row55}`);
                            worksheet.mergeCells(`I${_Row55}: K${_Row55}`); 
                            worksheet.unMergeCells(`V${_Row55}: X${_Row55}`);
                            worksheet.mergeCells(`V${_Row55}: X${_Row55}`); 
                            worksheet.unMergeCells(`AI${_Row55}: AK${_Row55}`);
                            worksheet.mergeCells(`AI${_Row55}: AK${_Row55}`);

                            worksheet.unMergeCells(`I${_Row57}: K${_Row57}`);
                            worksheet.mergeCells(`I${_Row57}: K${_Row57}`); 
                            worksheet.unMergeCells(`V${_Row57}: X${_Row57}`);
                            worksheet.mergeCells(`V${_Row57}: X${_Row57}`); 
                            worksheet.unMergeCells(`AI${_Row57}: AK${_Row57}`);
                            worksheet.mergeCells(`AI${_Row57}: AK${_Row57}`);

                            worksheet.unMergeCells(`I${_Row58}: K${_Row58}`);
                            worksheet.mergeCells(`I${_Row58}: K${_Row58}`); 
                            worksheet.unMergeCells(`V${_Row58}: X${_Row58}`);
                            worksheet.mergeCells(`V${_Row58}: X${_Row58}`); 
                            worksheet.unMergeCells(`AI${_Row58}: AK${_Row58}`);
                            worksheet.mergeCells(`AI${_Row58}: AK${_Row58}`);

                            worksheet.unMergeCells(`I${_Row59}: K${_Row59}`);
                            worksheet.mergeCells(`I${_Row59}: K${_Row59}`); 
                            worksheet.unMergeCells(`V${_Row59}: X${_Row59}`);
                            worksheet.mergeCells(`V${_Row59}: X${_Row59}`); 
                            worksheet.unMergeCells(`AI${_Row59}: AK${_Row59}`);
                            worksheet.mergeCells(`AI${_Row59}: AK${_Row59}`);

                            worksheet.unMergeCells(`I${_Row60}: K${_Row60}`);
                            worksheet.mergeCells(`I${_Row60}: K${_Row60}`); 
                            worksheet.unMergeCells(`V${_Row60}: X${_Row60}`);
                            worksheet.mergeCells(`V${_Row60}: X${_Row60}`); 
                            worksheet.unMergeCells(`AI${_Row60}: AK${_Row60}`);
                            worksheet.mergeCells(`AI${_Row60}: AK${_Row60}`);

                            worksheet.unMergeCells(`I${_Row61}: K${_Row61}`);
                            worksheet.mergeCells(`I${_Row61}: K${_Row61}`); 
                            worksheet.unMergeCells(`V${_Row61}: X${_Row61}`);
                            worksheet.mergeCells(`V${_Row61}: X${_Row61}`); 
                            worksheet.unMergeCells(`AI${_Row61}: AK${_Row61}`);
                            worksheet.mergeCells(`AI${_Row61}: AK${_Row61}`);

                            worksheet.unMergeCells(`E${_Row61}: G${_Row61}`);
                            worksheet.mergeCells(`E${_Row61}: G${_Row61}`); 
                            worksheet.unMergeCells(`R${_Row61}: T${_Row61}`);
                            worksheet.mergeCells(`R${_Row61}: T${_Row61}`); 
                            worksheet.unMergeCells(`AE${_Row61}: AG${_Row61}`);
                            worksheet.mergeCells(`AE${_Row61}: AG${_Row61}`);

                            worksheet.unMergeCells(`I${_Row62}: K${_Row62}`);
                            worksheet.mergeCells(`I${_Row62}: K${_Row62}`); 
                            worksheet.unMergeCells(`V${_Row62}: X${_Row62}`);
                            worksheet.mergeCells(`V${_Row62}: X${_Row62}`); 
                            worksheet.unMergeCells(`AI${_Row62}: AK${_Row62}`);
                            worksheet.mergeCells(`AI${_Row62}: AK${_Row62}`);

                            worksheet.unMergeCells(`F${_Row63}: K${_Row63}`);
                            worksheet.mergeCells(`F${_Row63}: K${_Row63}`); 
                            worksheet.unMergeCells(`S${_Row63}: X${_Row63}`);
                            worksheet.mergeCells(`S${_Row63}: X${_Row63}`); 
                            worksheet.unMergeCells(`AF${_Row63}: AK${_Row63}`);
                            worksheet.mergeCells(`AF${_Row63}: AK${_Row63}`);

                            worksheet.getRow(_Row19).hidden = true;
                            worksheet.getRow(_Row20).hidden = true;
                            worksheet.getRow(_Row39).hidden = true;
                            worksheet.getRow(_Row40).hidden = true;
                            worksheet.getRow(_Row66).hidden = true;

                            // switch(mod){
                            switch(count_person){    

                                case 1:{
                                    //insert master
                                    exceljs.getCellByAddress(that, `B${_Row2}`).value = tmpData["AA"];
                                    exceljs.getCellByAddress(that, `L${_Row3}`).value = i+1;
                                    exceljs.getCellByAddress(that, `F${_Row4}`).value = `${tmpData["A0"]} - ${tmpData["A1"]}`;
                                    exceljs.getCellByAddress(that, `F${_Row6}`).value = tmpData["A2"] ;
                                    exceljs.getCellByAddress(that, `F${_Row7}`).value = tmpData["A3"] ;
                                    exceljs.getCellByAddress(that, `F${_Row8}`).value = tmpData["A4"] ;
                                    exceljs.getCellByAddress(that, `F${_Row9}`).value = tmpData["A5"] ;
                                    exceljs.getCellByAddress(that, `F${_Row10}`).value = tmpData["A6"] ;
                                    exceljs.getCellByAddress(that, `F${_Row11}`).value = tmpData["A7"] ;
                                    exceljs.getCellByAddress(that, `F${_Row12}`).value = tmpData["SALARY_LEVEL2"] ;
                                    exceljs.getCellByAddress(that, `F${_Row13}`).value = tmpData["A9"] ;
                                    exceljs.getCellByAddress(that, `F${_Row14}`).value = tmpData["A34"] ;
                                    exceljs.getCellByAddress(that, `F${_Row15}`).value = tmpData["ALLOW_2"] ;
                                    exceljs.getCellByAddress(that, `F${_Row16}`).value = tmpData["ALLOW_3"] ;
                                    exceljs.getCellByAddress(that, `F${_Row17}`).value = tmpData["ALLOW_4"] ;
                                    exceljs.getCellByAddress(that, `F${_Row18}`).value = tmpData["A10"] ;
                                    exceljs.getCellByAddress(that, `J${_Row12}`).value = `đ /  ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `J${_Row13}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `J${_Row14}`).value = `${tmpData["A33"]} năm`;
                                    exceljs.getCellByAddress(that, `J${_Row15}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `J${_Row16}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `J${_Row17}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `J${_Row18}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `D${_Row19}`).value = tmpData["code"] ;
                                    exceljs.getCellByAddress(that, `G${_Row19}`).value = tmpData["code"] ;
                                    exceljs.getCellByAddress(that, `J${_Row19}`).value = `Bậc ${tmpData["code"]}`;
                                    exceljs.getCellByAddress(that, `J${_Row20}`).value = tmpData["code"] ;
                                    exceljs.getCellByAddress(that, `D${_Row21}`).value = tmpData["A11"] ;
                                    exceljs.getCellByAddress(that, `J${_Row21}`).value = tmpData["A12"] ;
                                    exceljs.getCellByAddress(that, `J${_Row23}`).value = tmpData["A56"] ;
                                    exceljs.getCellByAddress(that, `D${_Row24}`).value = tmpData["ABS_SUPENSION"] ;
                                    exceljs.getCellByAddress(that, `J${_Row24}`).value = tmpData["ABS_SUPENSION_AMT"] ;
                                    exceljs.getCellByAddress(that, `D${_Row25}`).value = tmpData["ABS_QUARANTINE"] ;
                                    exceljs.getCellByAddress(that, `J${_Row25}`).value = tmpData["ABS_QUARANTINE_AMT"] ;
                                    exceljs.getCellByAddress(that, `D${_Row26}`).value = tmpData["A13"] ;
                                    exceljs.getCellByAddress(that, `J${_Row26}`).value = tmpData["A14"] ;
                                    exceljs.getCellByAddress(that, `D${_Row28}`).value = tmpData["A15"] ;
                                    exceljs.getCellByAddress(that, `J${_Row28}`).value = tmpData["A16"] ;
                                    exceljs.getCellByAddress(that, `D${_Row30}`).value = tmpData["A17"] ;
                                    exceljs.getCellByAddress(that, `J${_Row30}`).value = tmpData["A18"] ;
                                    exceljs.getCellByAddress(that, `D${_Row32}`).value = tmpData["A19"] ;
                                    exceljs.getCellByAddress(that, `J${_Row32}`).value = tmpData["A20"] ;
                                    exceljs.getCellByAddress(that, `D${_Row34}`).value = tmpData["A23"] ;
                                    exceljs.getCellByAddress(that, `J${_Row34}`).value = tmpData["A24"] ;
                                    exceljs.getCellByAddress(that, `D${_Row37}`).value = tmpData["A25"] ;
                                    exceljs.getCellByAddress(that, `J${_Row37}`).value = tmpData["A26"] ;
                                    exceljs.getCellByAddress(that, `D${_Row38}`).value = tmpData["A27"] ;
                                    exceljs.getCellByAddress(that, `J${_Row38}`).value = tmpData["A28"] ;
                                    exceljs.getCellByAddress(that, `D${_Row41}`).value = tmpData["A31"] ;
                                    exceljs.getCellByAddress(that, `J${_Row41}`).value = tmpData["A32"] ;
                                    exceljs.getCellByAddress(that, `D${_Row42}`).value = tmpData["A35"] ;
                                    exceljs.getCellByAddress(that, `J${_Row42}`).value = tmpData["A36"] ;
                                    // exceljs.getCellByAddress(that, `D${_Row43}`).value = tmpData["code"] ;
                                    exceljs.getCellByAddress(that, `J${_Row43}`).value = tmpData["A37"] ;
                                    exceljs.getCellByAddress(that, `D${_Row44}`).value = tmpData["A38"] ;
                                    exceljs.getCellByAddress(that, `J${_Row44}`).value = tmpData["A39"] ;
                                    exceljs.getCellByAddress(that, `D${_Row45}`).value = tmpData["A54"] ;
                                    exceljs.getCellByAddress(that, `J${_Row45}`).value = tmpData["A55"] ;
                                    exceljs.getCellByAddress(that, `I${_Row46}`).value = tmpData["A40"] ;
                                    exceljs.getCellByAddress(that, `I${_Row49}`).value = tmpData["A41"] ;
                                    exceljs.getCellByAddress(that, `I${_Row50}`).value = tmpData["A42"] ;
                                    exceljs.getCellByAddress(that, `I${_Row51}`).value = tmpData["A43"] ;
                                    exceljs.getCellByAddress(that, `I${_Row52}`).value = tmpData["A44"] ;
                                    exceljs.getCellByAddress(that, `D${_Row52}`).value = tmpData["A45"] ;
                                    exceljs.getCellByAddress(that, `I${_Row53}`).value = tmpData["A46"] ;
                                    exceljs.getCellByAddress(that, `I${_Row54}`).value = tmpData["A47"] ;
                                    exceljs.getCellByAddress(that, `I${_Row55}`).value = tmpData["A48"] ;
                                    exceljs.getCellByAddress(that, `I${_Row57}`).value = tmpData["A49"] ;
                                    exceljs.getCellByAddress(that, `I${_Row58}`).value = tmpData["P_A_C_E_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `I${_Row59}`).value = tmpData["PCCC_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `I${_Row60}`).value = tmpData["COVID_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `I${_Row61}`).value = tmpData["A50"] ;
                                    exceljs.getCellByAddress(that, `E${_Row61}`).value = tmpData["A53"] ;
                                    exceljs.getCellByAddress(that, `I${_Row62}`).value = tmpData["A51"] ;
                                    exceljs.getCellByAddress(that, `F${_Row63}`).value = tmpData["A52"] ;

                                    break;
                                }
                                case 2:{
                                    //insert master
                                    exceljs.getCellByAddress(that, `O${_Row2}`).value = tmpData["AA"];
                                    exceljs.getCellByAddress(that, `Y${_Row3}`).value = i+1;
                                    exceljs.getCellByAddress(that, `S${_Row4}`).value = `${tmpData["A0"]} - ${tmpData["A1"]}`;
                                    exceljs.getCellByAddress(that, `S${_Row6}`).value = tmpData["A2"] ;
                                    exceljs.getCellByAddress(that, `S${_Row7}`).value = tmpData["A3"] ;
                                    exceljs.getCellByAddress(that, `S${_Row8}`).value = tmpData["A4"] ;
                                    exceljs.getCellByAddress(that, `S${_Row9}`).value = tmpData["A5"] ;
                                    exceljs.getCellByAddress(that, `S${_Row10}`).value = tmpData["A6"] ;
                                    exceljs.getCellByAddress(that, `S${_Row11}`).value = tmpData["A7"] ;
                                    exceljs.getCellByAddress(that, `S${_Row12}`).value = tmpData["SALARY_LEVEL2"] ;
                                    exceljs.getCellByAddress(that, `S${_Row13}`).value = tmpData["A9"] ;
                                    exceljs.getCellByAddress(that, `S${_Row14}`).value = tmpData["A34"] ;
                                    exceljs.getCellByAddress(that, `S${_Row15}`).value = tmpData["ALLOW_2"] ;
                                    exceljs.getCellByAddress(that, `S${_Row16}`).value = tmpData["ALLOW_3"] ;
                                    exceljs.getCellByAddress(that, `S${_Row17}`).value = tmpData["ALLOW_4"] ;
                                    exceljs.getCellByAddress(that, `S${_Row18}`).value = tmpData["A10"] ;
                                    exceljs.getCellByAddress(that, `W${_Row12}`).value = `đ /  ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `W${_Row13}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `W${_Row14}`).value = `${tmpData["A33"]} năm`;
                                    exceljs.getCellByAddress(that, `W${_Row15}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `W${_Row16}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `W${_Row17}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `W${_Row18}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    // exceljs.getCellByAddress(that, `Q${_Row19}`).value = tmpData["code"] ;
                                    // exceljs.getCellByAddress(that, `T${_Row19}`).value = tmpData["code"] ;
                                    // exceljs.getCellByAddress(that, `W${_Row19}`).value = `Bậc ${tmpData["code"]}`;
                                    // exceljs.getCellByAddress(that, `W${_Row20}`).value = tmpData["code"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row21}`).value = tmpData["A11"] ;
                                    exceljs.getCellByAddress(that, `W${_Row21}`).value = tmpData["A12"] ;
                                    exceljs.getCellByAddress(that, `W${_Row23}`).value = tmpData["A56"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row24}`).value = tmpData["ABS_SUPENSION"] ;
                                    exceljs.getCellByAddress(that, `W${_Row24}`).value = tmpData["ABS_SUPENSION_AMT"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row25}`).value = tmpData["ABS_QUARANTINE"] ;
                                    exceljs.getCellByAddress(that, `W${_Row25}`).value = tmpData["ABS_QUARANTINE_AMT"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row26}`).value = tmpData["A13"] ;
                                    exceljs.getCellByAddress(that, `W${_Row26}`).value = tmpData["A14"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row28}`).value = tmpData["A15"] ;
                                    exceljs.getCellByAddress(that, `W${_Row28}`).value = tmpData["A16"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row30}`).value = tmpData["A17"] ;
                                    exceljs.getCellByAddress(that, `W${_Row30}`).value = tmpData["A18"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row32}`).value = tmpData["A19"] ;
                                    exceljs.getCellByAddress(that, `W${_Row32}`).value = tmpData["A20"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row34}`).value = tmpData["A23"] ;
                                    exceljs.getCellByAddress(that, `W${_Row34}`).value = tmpData["A24"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row37}`).value = tmpData["A25"] ;
                                    exceljs.getCellByAddress(that, `W${_Row37}`).value = tmpData["A26"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row38}`).value = tmpData["A27"] ;
                                    exceljs.getCellByAddress(that, `W${_Row38}`).value = tmpData["A28"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row41}`).value = tmpData["A31"] ;
                                    exceljs.getCellByAddress(that, `W${_Row41}`).value = tmpData["A32"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row42}`).value = tmpData["A35"] ;
                                    exceljs.getCellByAddress(that, `W${_Row42}`).value = tmpData["A36"] ;
                                    // exceljs.getCellByAddress(that, `Q${_Row43}`).value = tmpData["code"] ;
                                    exceljs.getCellByAddress(that, `W${_Row43}`).value = tmpData["A37"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row44}`).value = tmpData["A38"] ;
                                    exceljs.getCellByAddress(that, `W${_Row44}`).value = tmpData["A39"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row45}`).value = tmpData["A54"] ;
                                    exceljs.getCellByAddress(that, `W${_Row45}`).value = tmpData["A55"] ;
                                    exceljs.getCellByAddress(that, `V${_Row46}`).value = tmpData["A40"] ;
                                    exceljs.getCellByAddress(that, `V${_Row49}`).value = tmpData["A41"] ;
                                    exceljs.getCellByAddress(that, `V${_Row50}`).value = tmpData["A42"] ;
                                    exceljs.getCellByAddress(that, `V${_Row51}`).value = tmpData["A43"] ;
                                    exceljs.getCellByAddress(that, `V${_Row52}`).value = tmpData["A44"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row52}`).value = tmpData["A45"] ;
                                    exceljs.getCellByAddress(that, `V${_Row53}`).value = tmpData["A46"] ;
                                    exceljs.getCellByAddress(that, `V${_Row54}`).value = tmpData["A47"] ;
                                    exceljs.getCellByAddress(that, `V${_Row55}`).value = tmpData["A48"] ;
                                    exceljs.getCellByAddress(that, `V${_Row57}`).value = tmpData["A49"] ;
                                    exceljs.getCellByAddress(that, `V${_Row58}`).value = tmpData["P_A_C_E_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `V${_Row59}`).value = tmpData["PCCC_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `V${_Row60}`).value = tmpData["COVID_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `V${_Row61}`).value = tmpData["A50"] ;
                                    exceljs.getCellByAddress(that, `R${_Row61}`).value = tmpData["A53"] ;
                                    exceljs.getCellByAddress(that, `V${_Row62}`).value = tmpData["A51"] ;
                                    exceljs.getCellByAddress(that, `S${_Row63}`).value = tmpData["A52"] ;

                                    break;
                                }
                                case 3:{
                                    //insert master
                                    exceljs.getCellByAddress(that, `AB${_Row2}`).value = tmpData["AA"];
                                    exceljs.getCellByAddress(that, `AL${_Row3}`).value = i+1;
                                    exceljs.getCellByAddress(that, `AF${_Row4}`).value = `${tmpData["A0"]} - ${tmpData["A1"]}`;
                                    exceljs.getCellByAddress(that, `AF${_Row6}`).value = tmpData["A2"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row7}`).value = tmpData["A3"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row8}`).value = tmpData["A4"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row9}`).value = tmpData["A5"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row10}`).value = tmpData["A6"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row11}`).value = tmpData["A7"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row12}`).value = tmpData["SALARY_LEVEL2"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row13}`).value = tmpData["A9"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row14}`).value = tmpData["A34"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row15}`).value = tmpData["ALLOW_2"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row16}`).value = tmpData["ALLOW_3"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row17}`).value = tmpData["ALLOW_4"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row18}`).value = tmpData["A10"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row12}`).value = `đ /  ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `AJ${_Row13}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `AJ${_Row14}`).value = `${tmpData["A33"]} năm`;
                                    exceljs.getCellByAddress(that, `AJ${_Row15}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `AJ${_Row16}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `AJ${_Row17}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `AJ${_Row18}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    // exceljs.getCellByAddress(that, `AD${_Row19}`).value = tmpData["code"] ;
                                    // exceljs.getCellByAddress(that, `AG${_Row19}`).value = tmpData["code"] ;
                                    // exceljs.getCellByAddress(that, `AJ${_Row19}`).value = `Bậc ${tmpData["code"]}`;
                                    // exceljs.getCellByAddress(that, `AJ${_Row20}`).value = tmpData["code"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row21}`).value = tmpData["A11"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row21}`).value = tmpData["A12"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row23}`).value = tmpData["A56"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row24}`).value = tmpData["ABS_SUPENSION"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row24}`).value = tmpData["ABS_SUPENSION_AMT"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row25}`).value = tmpData["ABS_QUARANTINE"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row25}`).value = tmpData["ABS_QUARANTINE_AMT"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row26}`).value = tmpData["A13"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row26}`).value = tmpData["A14"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row28}`).value = tmpData["A15"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row28}`).value = tmpData["A16"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row30}`).value = tmpData["A17"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row30}`).value = tmpData["A18"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row32}`).value = tmpData["A19"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row32}`).value = tmpData["A20"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row34}`).value = tmpData["A23"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row34}`).value = tmpData["A24"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row37}`).value = tmpData["A25"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row37}`).value = tmpData["A26"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row38}`).value = tmpData["A27"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row38}`).value = tmpData["A28"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row41}`).value = tmpData["A31"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row41}`).value = tmpData["A32"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row42}`).value = tmpData["A35"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row42}`).value = tmpData["A36"] ;
                                    // exceljs.getCellByAddress(that, `AD${_Row43}`).value = tmpData["code"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row43}`).value = tmpData["A37"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row44}`).value = tmpData["A38"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row44}`).value = tmpData["A39"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row45}`).value = tmpData["A54"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row45}`).value = tmpData["A55"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row46}`).value = tmpData["A40"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row49}`).value = tmpData["A41"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row50}`).value = tmpData["A42"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row51}`).value = tmpData["A43"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row52}`).value = tmpData["A44"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row52}`).value = tmpData["A45"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row53}`).value = tmpData["A46"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row54}`).value = tmpData["A47"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row55}`).value = tmpData["A48"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row57}`).value = tmpData["A49"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row58}`).value = tmpData["P_A_C_E_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row59}`).value = tmpData["PCCC_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row60}`).value = tmpData["COVID_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row61}`).value = tmpData["A50"] ;
                                    exceljs.getCellByAddress(that, `AE${_Row61}`).value = tmpData["A53"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row62}`).value = tmpData["A51"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row63}`).value = tmpData["A52"] ;
                                   
                                    break;
                                }
                            }

                            count_person = count_person +1;

                            // if (i==l.length -1){
                            if (i==dsoMaster.length -1){    
                                // switch (l.length % 3){
                                switch (dsoMaster.length % 3){
                                    case 1:{
                                                exceljs.getCellByAddress(that, `O${_Row2}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `Y${_Row3}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row4}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row6}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row7}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row8}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row9}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row10}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row11}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row12}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row13}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row14}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row15}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row16}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row17}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row18}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row12}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row13}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row14}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row15}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row16}`).value ="" ;
                                                exceljs.getCellByAddress(that, `W${_Row17}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row18}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row19}`).value = "" ;
                                                exceljs.getCellByAddress(that, `T${_Row19}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row19}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row20}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row21}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row21}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row23}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row24}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row24}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row25}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row25}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row26}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row26}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row28}`).value ="" ;
                                                exceljs.getCellByAddress(that, `W${_Row28}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row30}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row30}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row32}`).value ="" ;
                                                exceljs.getCellByAddress(that, `W${_Row32}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row34}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row34}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row37}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row37}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row38}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row38}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row41}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row41}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row42}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row42}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row43}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row43}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row44}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row44}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row45}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row45}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row46}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row49}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row50}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row51}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row52}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row52}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row53}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row54}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row55}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row57}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row58}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row59}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row60}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row61}`).value = "" ;
                                                exceljs.getCellByAddress(that, `R${_Row61}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row62}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row63}`).value = "" ;

                                                //////////////////////////////////////////////////////////
                                                
                                                exceljs.getCellByAddress(that, `AB${_Row2}`).value = "" ;
                                                exceljs.getCellByAddress(that, `AL${_Row3}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row4}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row6}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row7}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row8}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row9}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row10}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row11}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row12}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row13}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row14}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row15}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row16}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row17}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row18}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row12}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row13}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row14}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row15}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row16}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row17}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row18}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row19}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AG${_Row19}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row19}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row20}`).value = "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row21}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row21}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row23}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row24}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row24}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row25}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row25}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row26}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row26}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row28}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row28}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row30}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row30}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row32}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row32}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row34}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row34}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row37}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row37}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row38}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row38}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row41}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row41}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row42}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row42}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row43}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row43}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row44}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row44}`).value = "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row45}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row45}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row46}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row49}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row50}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row51}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row52}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row52}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row53}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row54}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row55}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row57}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row58}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row59}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row60}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row61}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AE${_Row61}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row62}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row63}`).value =  "" ;
                                        break;
                                    }
                                    case 2:{
                                                exceljs.getCellByAddress(that, `AL${_Row3}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row4}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row6}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row7}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row8}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row9}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row10}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row11}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row12}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row13}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row14}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row15}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row16}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row17}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row18}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row12}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row13}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row14}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row15}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row16}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row17}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row18}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row19}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AG${_Row19}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row19}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row20}`).value = "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row21}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row21}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row23}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row24}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row24}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row25}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row25}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row26}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row26}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row28}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row28}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row30}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row30}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row32}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row32}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row34}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row34}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row37}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row37}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row38}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row38}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row41}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row41}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row42}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row42}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row43}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row43}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row44}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row44}`).value = "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row45}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row45}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row46}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row49}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row50}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row51}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row52}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row52}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row53}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row54}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row55}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row57}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row58}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row59}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row60}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row61}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AE${_Row61}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row62}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row63}`).value =  "" ;

                                                break;
                                            }
                                }
                            }
                    }
                    

                } 
                else {
                    that.showNotification("danger", that.$t("no_data_found"), "", 4000);
                    return;
                }

                //download file excel sau khi xu ly xong
                await exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");

                break;
            }

//////////////////////////////////////

            case "03": {     
                excel = null;
                let exceljs =  require("@/plugins/exceljs.js");
                if(!!exceljs) {
                    exceljs = exceljs.default;
                }
        
                await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);                
                let worksheet = exceljs.worksheet();

                const dsoMaster = {
                    type: 'grid',
                    selpro: 'HR_1031160_I_PAYSLIP_P2',
                    para: p_param
                };

                let dataMaster = await that._dsoCall(dsoMaster, 'select', false);
                // let l= [{code: '100'},{code: '200'},{code: '300'},{code: '400'},{code: '500'},{code: '600'},{code: '700'},{code: '800'},{code: '11'},{code: '22'},{code: '33'}];
                if (dataMaster.length > 0) {    
                    let _startRow = 1;
                    let _startCol = 1; // col A
                    let _endRow = 69;
                    let _endCol = 17 //col R
        
                    let _rowCount = _endRow - _startRow + 1
                    let page=1;
                    let tmpIdx = 0;
                    let count_person =1;
                    let currMaster="";
                    
        
                    //copy trc
                    for (let i = 0; i < dataMaster.length; i++) {
                    //for (let i = 0; i < l.length; i++) {
                        
                        if (count_person ==4) 
                                {   page=page+1;  
                                    tmpIdx = tmpIdx +1;
                                    count_person =1;

                                    for (let j = 0; j < _rowCount; j++) {
                                        let _sourceRow = _startRow + j + ((tmpIdx-1) * _rowCount);
                                        let _targetRow = _startRow + j + (tmpIdx * _rowCount);
        
                                        exceljs.copyRow(_targetRow, _sourceRow, 'c');   
                                    }
                                    
                                    worksheet.getRow(tmpIdx * _rowCount).addPageBreak();
                                 }

                            currMaster = dataMaster[i];
                            let tmpData = {...currMaster};

                            let _Row1 = 1 + (tmpIdx * _rowCount);
                            let _Row2 = 2 + (tmpIdx * _rowCount);
                            let _Row3 = 3 + (tmpIdx * _rowCount);
                            let _Row4 = 4 + (tmpIdx * _rowCount);
                            let _Row6 = 6 + (tmpIdx * _rowCount);
                            let _Row7 = 7 + (tmpIdx * _rowCount);
                            let _Row8 = 8 + (tmpIdx * _rowCount);
                            let _Row9 = 9 + (tmpIdx * _rowCount);
                            let _Row10 = 10 + (tmpIdx * _rowCount);
                            let _Row11 = 11 + (tmpIdx * _rowCount);
                            let _Row12 = 12 + (tmpIdx * _rowCount);
                            let _Row13 = 13 + (tmpIdx * _rowCount);
                            let _Row14 = 14 + (tmpIdx * _rowCount);
                            let _Row15 = 15 + (tmpIdx * _rowCount);
                            let _Row16 = 16 + (tmpIdx * _rowCount);
                            let _Row17 = 17 + (tmpIdx * _rowCount);
                            let _Row18 = 18 + (tmpIdx * _rowCount);
                            let _Row19 = 19 + (tmpIdx * _rowCount);
                            let _Row20 = 20 + (tmpIdx * _rowCount);
                            let _Row21 = 21 + (tmpIdx * _rowCount);
                            let _Row22 = 22 + (tmpIdx * _rowCount);
                            let _Row23 = 23 + (tmpIdx * _rowCount);
                            let _Row24 = 24 + (tmpIdx * _rowCount);
                            let _Row25 = 25 + (tmpIdx * _rowCount);
                            let _Row26 = 26 + (tmpIdx * _rowCount);
                            let _Row28 = 28 + (tmpIdx * _rowCount);
                            let _Row30 = 30 + (tmpIdx * _rowCount);
                            let _Row32 = 32 + (tmpIdx * _rowCount);
                            let _Row34 = 34 + (tmpIdx * _rowCount);
                            let _Row37 = 37 + (tmpIdx * _rowCount);
                            let _Row38 = 38 + (tmpIdx * _rowCount);
                            let _Row39 = 39 + (tmpIdx * _rowCount);
                            let _Row40 = 40 + (tmpIdx * _rowCount);
                            let _Row41 = 41 + (tmpIdx * _rowCount);
                            let _Row42 = 42 + (tmpIdx * _rowCount);
                            let _Row43 = 43 + (tmpIdx * _rowCount);
                            let _Row44 = 44 + (tmpIdx * _rowCount);
                            let _Row45 = 45 + (tmpIdx * _rowCount);
                            let _Row46 = 46 + (tmpIdx * _rowCount);
                            let _Row49 = 49 + (tmpIdx * _rowCount);
                            let _Row50 = 50 + (tmpIdx * _rowCount);
                            let _Row51 = 51 + (tmpIdx * _rowCount);
                            let _Row52 = 52 + (tmpIdx * _rowCount);
                            let _Row53 = 53 + (tmpIdx * _rowCount);
                            let _Row54 = 54 + (tmpIdx * _rowCount);
                            let _Row55 = 55 + (tmpIdx * _rowCount);
                            let _Row57 = 57 + (tmpIdx * _rowCount);
                            let _Row58 = 58 + (tmpIdx * _rowCount);
                            let _Row59 = 59 + (tmpIdx * _rowCount);
                            let _Row60 = 60 + (tmpIdx * _rowCount);
                            let _Row61 = 61 + (tmpIdx * _rowCount);
                            let _Row62 = 62 + (tmpIdx * _rowCount);
                            let _Row63 = 63 + (tmpIdx * _rowCount);
                            let _Row66 = 66 + (tmpIdx * _rowCount);
                            
                            worksheet.unMergeCells(`B${_Row2}: L${_Row2}`);
                            worksheet.mergeCells(`B${_Row2}: L${_Row2}`);  
                            worksheet.unMergeCells(`O${_Row2}: Y${_Row2}`);
                            worksheet.mergeCells(`O${_Row2}: Y${_Row2}`);  
                            worksheet.unMergeCells(`AB${_Row2}: AL${_Row2}`);
                            worksheet.mergeCells(`AB${_Row2}: AL${_Row2}`); 

                            worksheet.unMergeCells(`B${_Row3}: K${_Row3}`);
                            worksheet.mergeCells(`B${_Row3}: K${_Row3}`); 
                            worksheet.unMergeCells(`O${_Row3}: X${_Row3}`);
                            worksheet.mergeCells(`O${_Row3}: X${_Row3}`); 
                            worksheet.unMergeCells(`AB${_Row3}: AK${_Row3}`);
                            worksheet.mergeCells(`AB${_Row3}: AK${_Row3}`); 

                            worksheet.unMergeCells(`B${_Row4}: E${_Row4}`);
                            worksheet.mergeCells(`B${_Row4}: E${_Row4}`); 
                            worksheet.unMergeCells(`O${_Row4}: R${_Row4}`);
                            worksheet.mergeCells(`O${_Row4}: R${_Row4}`); 
                            worksheet.unMergeCells(`AB${_Row4}: AE${_Row4}`);
                            worksheet.mergeCells(`AB${_Row4}: AE${_Row4}`); 

                            worksheet.unMergeCells(`B${_Row6}: D${_Row6}`);
                            worksheet.mergeCells(`B${_Row6}: D${_Row6}`); 
                            worksheet.unMergeCells(`B${_Row7}: D${_Row7}`);
                            worksheet.mergeCells(`B${_Row7}: D${_Row7}`); 
                            worksheet.unMergeCells(`B${_Row8}: D${_Row8}`);
                            worksheet.mergeCells(`B${_Row8}: D${_Row8}`); 
                            worksheet.unMergeCells(`B${_Row9}: D${_Row9}`);
                            worksheet.mergeCells(`B${_Row9}: D${_Row9}`); 
                            worksheet.unMergeCells(`B${_Row10}: D${_Row10}`);
                            worksheet.mergeCells(`B${_Row10}: D${_Row10}`); 
                            worksheet.unMergeCells(`B${_Row11}: D${_Row11}`);
                            worksheet.mergeCells(`B${_Row11}: D${_Row11}`); 
                            worksheet.unMergeCells(`B${_Row12}: D${_Row12}`);
                            worksheet.mergeCells(`B${_Row12}: D${_Row12}`); 
                            worksheet.unMergeCells(`B${_Row13}: D${_Row13}`);
                            worksheet.mergeCells(`B${_Row13}: D${_Row13}`); 
                            worksheet.unMergeCells(`B${_Row14}: D${_Row14}`);
                            worksheet.mergeCells(`B${_Row14}: D${_Row14}`); 
                            worksheet.unMergeCells(`B${_Row15}: D${_Row15}`);
                            worksheet.mergeCells(`B${_Row15}: D${_Row15}`); 
                            worksheet.unMergeCells(`B${_Row16}: D${_Row16}`);
                            worksheet.mergeCells(`B${_Row16}: D${_Row16}`); 
                            worksheet.unMergeCells(`B${_Row17}: D${_Row17}`);
                            worksheet.mergeCells(`B${_Row17}: D${_Row17}`); 
                            worksheet.unMergeCells(`B${_Row18}: D${_Row18}`);
                            worksheet.mergeCells(`B${_Row18}: D${_Row18}`); 

                            worksheet.unMergeCells(`O${_Row6}: Q${_Row6}`);
                            worksheet.mergeCells(`O${_Row6}: Q${_Row6}`); 
                            worksheet.unMergeCells(`O${_Row7}: Q${_Row7}`);
                            worksheet.mergeCells(`O${_Row7}: Q${_Row7}`); 
                            worksheet.unMergeCells(`O${_Row8}: Q${_Row8}`);
                            worksheet.mergeCells(`O${_Row8}: Q${_Row8}`); 
                            worksheet.unMergeCells(`O${_Row9}: Q${_Row9}`);
                            worksheet.mergeCells(`O${_Row9}: Q${_Row9}`); 
                            worksheet.unMergeCells(`O${_Row10}: Q${_Row10}`);
                            worksheet.mergeCells(`O${_Row10}: Q${_Row10}`); 
                            worksheet.unMergeCells(`O${_Row11}: Q${_Row11}`);
                            worksheet.mergeCells(`O${_Row11}: Q${_Row11}`); 
                            worksheet.unMergeCells(`O${_Row12}: Q${_Row12}`);
                            worksheet.mergeCells(`O${_Row12}: Q${_Row12}`); 
                            worksheet.unMergeCells(`O${_Row13}: Q${_Row13}`);
                            worksheet.mergeCells(`O${_Row13}: Q${_Row13}`); 
                            worksheet.unMergeCells(`O${_Row14}: Q${_Row14}`);
                            worksheet.mergeCells(`O${_Row14}: Q${_Row14}`); 
                            worksheet.unMergeCells(`O${_Row15}: Q${_Row15}`);
                            worksheet.mergeCells(`O${_Row15}: Q${_Row15}`); 
                            worksheet.unMergeCells(`O${_Row16}: Q${_Row16}`);
                            worksheet.mergeCells(`O${_Row16}: Q${_Row16}`); 
                            worksheet.unMergeCells(`O${_Row17}: Q${_Row17}`);
                            worksheet.mergeCells(`O${_Row17}: Q${_Row17}`); 
                            worksheet.unMergeCells(`O${_Row18}: Q${_Row18}`);
                            worksheet.mergeCells(`O${_Row18}: Q${_Row18}`); 

                            worksheet.unMergeCells(`AB${_Row6}: AD${_Row6}`);
                            worksheet.mergeCells(`AB${_Row6}: AD${_Row6}`);
                            worksheet.unMergeCells(`AB${_Row7}: AD${_Row7}`);
                            worksheet.mergeCells(`AB${_Row7}: AD${_Row7}`); 
                            worksheet.unMergeCells(`AB${_Row8}: AD${_Row8}`);
                            worksheet.mergeCells(`AB${_Row8}: AD${_Row8}`); 
                            worksheet.unMergeCells(`AB${_Row9}: AD${_Row9}`);
                            worksheet.mergeCells(`AB${_Row9}: AD${_Row9}`); 
                            worksheet.unMergeCells(`AB${_Row10}: AD${_Row10}`);
                            worksheet.mergeCells(`AB${_Row10}: AD${_Row10}`); 
                            worksheet.unMergeCells(`AB${_Row11}: AD${_Row11}`);
                            worksheet.mergeCells(`AB${_Row11}: AD${_Row11}`); 
                            worksheet.unMergeCells(`AB${_Row12}: AD${_Row12}`);
                            worksheet.mergeCells(`AB${_Row12}: AD${_Row12}`); 
                            worksheet.unMergeCells(`AB${_Row13}: AD${_Row13}`);
                            worksheet.mergeCells(`AB${_Row13}: AD${_Row13}`); 
                            worksheet.unMergeCells(`AB${_Row14}: AD${_Row14}`);
                            worksheet.mergeCells(`AB${_Row14}: AD${_Row14}`); 
                            worksheet.unMergeCells(`AB${_Row15}: AD${_Row15}`);
                            worksheet.mergeCells(`AB${_Row15}: AD${_Row15}`); 
                            worksheet.unMergeCells(`AB${_Row16}: AD${_Row16}`);
                            worksheet.mergeCells(`AB${_Row16}: AD${_Row16}`); 
                            worksheet.unMergeCells(`AB${_Row17}: AD${_Row17}`);
                            worksheet.mergeCells(`AB${_Row17}: AD${_Row17}`); 
                            worksheet.unMergeCells(`AB${_Row18}: AD${_Row18}`);
                            worksheet.mergeCells(`AB${_Row18}: AD${_Row18}`);                             

                            worksheet.unMergeCells(`F${_Row12}: I${_Row12}`);
                            worksheet.mergeCells(`F${_Row12}: I${_Row12}`); 
                            worksheet.unMergeCells(`F${_Row13}: I${_Row13}`);
                            worksheet.mergeCells(`F${_Row13}: I${_Row13}`); 
                            worksheet.unMergeCells(`F${_Row14}: I${_Row14}`);
                            worksheet.mergeCells(`F${_Row14}: I${_Row14}`); 
                            worksheet.unMergeCells(`F${_Row15}: I${_Row15}`);
                            worksheet.mergeCells(`F${_Row15}: I${_Row15}`); 
                            worksheet.unMergeCells(`F${_Row16}: I${_Row16}`);
                            worksheet.mergeCells(`F${_Row16}: I${_Row16}`); 
                            worksheet.unMergeCells(`F${_Row17}: I${_Row17}`);
                            worksheet.mergeCells(`F${_Row17}: I${_Row17}`); 
                            worksheet.unMergeCells(`F${_Row18}: I${_Row18}`);
                            worksheet.mergeCells(`F${_Row18}: I${_Row18}`); 

                            worksheet.unMergeCells(`S${_Row12}: U${_Row12}`);
                            worksheet.mergeCells(`S${_Row12}: U${_Row12}`); 
                            worksheet.unMergeCells(`S${_Row13}: U${_Row13}`);
                            worksheet.mergeCells(`S${_Row13}: U${_Row13}`); 
                            worksheet.unMergeCells(`S${_Row14}: U${_Row14}`);
                            worksheet.mergeCells(`S${_Row14}: U${_Row14}`); 
                            worksheet.unMergeCells(`S${_Row15}: U${_Row15}`);
                            worksheet.mergeCells(`S${_Row15}: U${_Row15}`); 
                            worksheet.unMergeCells(`S${_Row16}: U${_Row16}`);
                            worksheet.mergeCells(`S${_Row16}: U${_Row16}`); 
                            worksheet.unMergeCells(`S${_Row17}: U${_Row17}`);
                            worksheet.mergeCells(`S${_Row17}: U${_Row17}`); 
                            worksheet.unMergeCells(`S${_Row18}: U${_Row18}`);
                            worksheet.mergeCells(`S${_Row18}: U${_Row18}`); 

                            worksheet.unMergeCells(`AF${_Row12}: AI${_Row12}`);
                            worksheet.mergeCells(`AF${_Row12}: AI${_Row12}`); 
                            worksheet.unMergeCells(`AF${_Row13}: AI${_Row13}`);
                            worksheet.mergeCells(`AF${_Row13}: AI${_Row13}`); 
                            worksheet.unMergeCells(`AF${_Row14}: AI${_Row14}`);
                            worksheet.mergeCells(`AF${_Row14}: AI${_Row14}`); 
                            worksheet.unMergeCells(`AF${_Row15}: AI${_Row15}`);
                            worksheet.mergeCells(`AF${_Row15}: AI${_Row15}`); 
                            worksheet.unMergeCells(`AF${_Row16}: AI${_Row16}`);
                            worksheet.mergeCells(`AF${_Row16}: AI${_Row16}`); 
                            worksheet.unMergeCells(`AF${_Row17}: AI${_Row17}`);
                            worksheet.mergeCells(`AF${_Row17}: AI${_Row17}`); 
                            worksheet.unMergeCells(`AF${_Row18}: AI${_Row18}`);
                            worksheet.mergeCells(`AF${_Row18}: AI${_Row18}`); 

                            worksheet.unMergeCells(`J${_Row20}: K${_Row20}`);
                            worksheet.mergeCells(`J${_Row20}: K${_Row20}`); 
                            worksheet.unMergeCells(`W${_Row20}: X${_Row20}`);
                            worksheet.mergeCells(`W${_Row20}: X${_Row20}`); 
                            worksheet.unMergeCells(`AJ${_Row20}: AK${_Row20}`);
                            worksheet.mergeCells(`AJ${_Row20}: AK${_Row20}`); 

                            worksheet.unMergeCells(`J${_Row21}: K${_Row21}`);
                            worksheet.mergeCells(`J${_Row21}: K${_Row21}`); 
                            worksheet.unMergeCells(`W${_Row21}: X${_Row21}`);
                            worksheet.mergeCells(`W${_Row21}: X${_Row21}`); 
                            worksheet.unMergeCells(`AJ${_Row21}: AK${_Row21}`);
                            worksheet.mergeCells(`AJ${_Row21}: AK${_Row21}`); 

                            worksheet.unMergeCells(`J${_Row23}: K${_Row23}`);
                            worksheet.mergeCells(`J${_Row23}: K${_Row23}`); 
                            worksheet.unMergeCells(`W${_Row23}: X${_Row23}`);
                            worksheet.mergeCells(`W${_Row23}: X${_Row23}`); 
                            worksheet.unMergeCells(`AJ${_Row23}: AK${_Row23}`);
                            worksheet.mergeCells(`AJ${_Row23}: AK${_Row23}`); 

                            worksheet.unMergeCells(`J${_Row24}: K${_Row24}`);
                            worksheet.mergeCells(`J${_Row24}: K${_Row24}`); 
                            worksheet.unMergeCells(`W${_Row24}: X${_Row24}`);
                            worksheet.mergeCells(`W${_Row24}: X${_Row24}`); 
                            worksheet.unMergeCells(`AJ${_Row24}: AK${_Row24}`);
                            worksheet.mergeCells(`AJ${_Row24}: AK${_Row24}`); 

                            worksheet.unMergeCells(`J${_Row25}: K${_Row25}`);
                            worksheet.mergeCells(`J${_Row25}: K${_Row25}`); 
                            worksheet.unMergeCells(`W${_Row25}: X${_Row25}`);
                            worksheet.mergeCells(`W${_Row25}: X${_Row25}`); 
                            worksheet.unMergeCells(`AJ${_Row25}: AK${_Row25}`);
                            worksheet.mergeCells(`AJ${_Row25}: AK${_Row25}`); 

                            worksheet.unMergeCells(`J${_Row26}: K${_Row26}`);
                            worksheet.mergeCells(`J${_Row26}: K${_Row26}`); 
                            worksheet.unMergeCells(`W${_Row26}: X${_Row26}`);
                            worksheet.mergeCells(`W${_Row26}: X${_Row26}`); 
                            worksheet.unMergeCells(`AJ${_Row26}: AK${_Row26}`);
                            worksheet.mergeCells(`AJ${_Row26}: AK${_Row26}`); 

                            worksheet.unMergeCells(`J${_Row28}: K${_Row28}`);
                            worksheet.mergeCells(`J${_Row28}: K${_Row28}`); 
                            worksheet.unMergeCells(`W${_Row28}: X${_Row28}`);
                            worksheet.mergeCells(`W${_Row28}: X${_Row28}`); 
                            worksheet.unMergeCells(`AJ${_Row28}: AK${_Row28}`);
                            worksheet.mergeCells(`AJ${_Row28}: AK${_Row28}`); 

                            worksheet.unMergeCells(`J${_Row30}: K${_Row30}`);
                            worksheet.mergeCells(`J${_Row30}: K${_Row30}`); 
                            worksheet.unMergeCells(`W${_Row30}: X${_Row30}`);
                            worksheet.mergeCells(`W${_Row30}: X${_Row30}`); 
                            worksheet.unMergeCells(`AJ${_Row30}: AK${_Row30}`);
                            worksheet.mergeCells(`AJ${_Row30}: AK${_Row30}`); 

                            worksheet.unMergeCells(`J${_Row32}: K${_Row32}`);
                            worksheet.mergeCells(`J${_Row32}: K${_Row32}`); 
                            worksheet.unMergeCells(`W${_Row32}: X${_Row32}`);
                            worksheet.mergeCells(`W${_Row32}: X${_Row32}`); 
                            worksheet.unMergeCells(`AJ${_Row32}: AK${_Row32}`);
                            worksheet.mergeCells(`AJ${_Row32}: AK${_Row32}`); 

                            worksheet.unMergeCells(`J${_Row34}: K${_Row34}`);
                            worksheet.mergeCells(`J${_Row34}: K${_Row34}`); 
                            worksheet.unMergeCells(`W${_Row34}: X${_Row34}`);
                            worksheet.mergeCells(`W${_Row34}: X${_Row34}`); 
                            worksheet.unMergeCells(`AJ${_Row34}: AK${_Row34}`);
                            worksheet.mergeCells(`AJ${_Row34}: AK${_Row34}`); 

                            worksheet.unMergeCells(`J${_Row37}: K${_Row37}`);
                            worksheet.mergeCells(`J${_Row37}: K${_Row37}`); 
                            worksheet.unMergeCells(`W${_Row37}: X${_Row37}`);
                            worksheet.mergeCells(`W${_Row37}: X${_Row37}`); 
                            worksheet.unMergeCells(`AJ${_Row37}: AK${_Row37}`);
                            worksheet.mergeCells(`AJ${_Row37}: AK${_Row37}`); 

                            worksheet.unMergeCells(`J${_Row38}: K${_Row38}`);
                            worksheet.mergeCells(`J${_Row38}: K${_Row38}`); 
                            worksheet.unMergeCells(`W${_Row38}: X${_Row38}`);
                            worksheet.mergeCells(`W${_Row38}: X${_Row38}`); 
                            worksheet.unMergeCells(`AJ${_Row38}: AK${_Row38}`);
                            worksheet.mergeCells(`AJ${_Row38}: AK${_Row38}`); 

                            worksheet.unMergeCells(`J${_Row41}: K${_Row41}`);
                            worksheet.mergeCells(`J${_Row41}: K${_Row41}`); 
                            worksheet.unMergeCells(`W${_Row41}: X${_Row41}`);
                            worksheet.mergeCells(`W${_Row41}: X${_Row41}`); 
                            worksheet.unMergeCells(`AJ${_Row41}: AK${_Row41}`);
                            worksheet.mergeCells(`AJ${_Row41}: AK${_Row41}`); 

                            worksheet.unMergeCells(`J${_Row42}: K${_Row42}`);
                            worksheet.mergeCells(`J${_Row42}: K${_Row42}`); 
                            worksheet.unMergeCells(`W${_Row42}: X${_Row42}`);
                            worksheet.mergeCells(`W${_Row42}: X${_Row42}`); 
                            worksheet.unMergeCells(`AJ${_Row42}: AK${_Row42}`);
                            worksheet.mergeCells(`AJ${_Row42}: AK${_Row42}`); 

                            worksheet.unMergeCells(`J${_Row43}: K${_Row43}`);
                            worksheet.mergeCells(`J${_Row43}: K${_Row43}`); 
                            worksheet.unMergeCells(`W${_Row43}: X${_Row43}`);
                            worksheet.mergeCells(`W${_Row43}: X${_Row43}`); 
                            worksheet.unMergeCells(`AJ${_Row43}: AK${_Row43}`);
                            worksheet.mergeCells(`AJ${_Row43}: AK${_Row43}`); 

                            worksheet.unMergeCells(`J${_Row44}: K${_Row44}`);
                            worksheet.mergeCells(`J${_Row44}: K${_Row44}`); 
                            worksheet.unMergeCells(`W${_Row44}: X${_Row44}`);
                            worksheet.mergeCells(`W${_Row44}: X${_Row44}`); 
                            worksheet.unMergeCells(`AJ${_Row44}: AK${_Row44}`);
                            worksheet.mergeCells(`AJ${_Row44}: AK${_Row44}`); 

                            worksheet.unMergeCells(`J${_Row45}: K${_Row45}`);
                            worksheet.mergeCells(`J${_Row45}: K${_Row45}`); 
                            worksheet.unMergeCells(`W${_Row45}: X${_Row45}`);
                            worksheet.mergeCells(`W${_Row45}: X${_Row45}`); 
                            worksheet.unMergeCells(`AJ${_Row45}: AK${_Row45}`);
                            worksheet.mergeCells(`AJ${_Row45}: AK${_Row45}`); 

                            worksheet.unMergeCells(`I${_Row46}: K${_Row46}`);
                            worksheet.mergeCells(`I${_Row46}: K${_Row46}`); 
                            worksheet.unMergeCells(`V${_Row46}: X${_Row46}`);
                            worksheet.mergeCells(`V${_Row46}: X${_Row46}`); 
                            worksheet.unMergeCells(`AI${_Row46}: AK${_Row46}`);
                            worksheet.mergeCells(`AI${_Row46}: AK${_Row46}`); 

                            worksheet.unMergeCells(`I${_Row49}: K${_Row49}`);
                            worksheet.mergeCells(`I${_Row49}: K${_Row49}`); 
                            worksheet.unMergeCells(`V${_Row49}: X${_Row49}`);
                            worksheet.mergeCells(`V${_Row49}: X${_Row49}`); 
                            worksheet.unMergeCells(`AI${_Row49}: AK${_Row49}`);
                            worksheet.mergeCells(`AI${_Row49}: AK${_Row49}`); 

                            worksheet.unMergeCells(`I${_Row50}: K${_Row50}`);
                            worksheet.mergeCells(`I${_Row50}: K${_Row50}`); 
                            worksheet.unMergeCells(`V${_Row50}: X${_Row50}`);
                            worksheet.mergeCells(`V${_Row50}: X${_Row50}`); 
                            worksheet.unMergeCells(`AI${_Row50}: AK${_Row50}`);
                            worksheet.mergeCells(`AI${_Row50}: AK${_Row50}`); 

                            worksheet.unMergeCells(`I${_Row51}: K${_Row51}`);
                            worksheet.mergeCells(`I${_Row51}: K${_Row51}`); 
                            worksheet.unMergeCells(`V${_Row51}: X${_Row51}`);
                            worksheet.mergeCells(`V${_Row51}: X${_Row51}`); 
                            worksheet.unMergeCells(`AI${_Row51}: AK${_Row51}`);
                            worksheet.mergeCells(`AI${_Row51}: AK${_Row51}`);

                            worksheet.unMergeCells(`I${_Row52}: K${_Row52}`);
                            worksheet.mergeCells(`I${_Row52}: K${_Row52}`); 
                            worksheet.unMergeCells(`V${_Row52}: X${_Row52}`);
                            worksheet.mergeCells(`V${_Row52}: X${_Row52}`); 
                            worksheet.unMergeCells(`AI${_Row52}: AK${_Row52}`);
                            worksheet.mergeCells(`AI${_Row52}: AK${_Row52}`);

                            worksheet.unMergeCells(`I${_Row53}: K${_Row53}`);
                            worksheet.mergeCells(`I${_Row53}: K${_Row53}`); 
                            worksheet.unMergeCells(`V${_Row53}: X${_Row53}`);
                            worksheet.mergeCells(`V${_Row53}: X${_Row53}`); 
                            worksheet.unMergeCells(`AI${_Row53}: AK${_Row53}`);
                            worksheet.mergeCells(`AI${_Row53}: AK${_Row53}`);

                            worksheet.unMergeCells(`I${_Row54}: K${_Row54}`);
                            worksheet.mergeCells(`I${_Row54}: K${_Row54}`); 
                            worksheet.unMergeCells(`V${_Row54}: X${_Row54}`);
                            worksheet.mergeCells(`V${_Row54}: X${_Row54}`); 
                            worksheet.unMergeCells(`AI${_Row54}: AK${_Row54}`);
                            worksheet.mergeCells(`AI${_Row54}: AK${_Row54}`);

                            worksheet.unMergeCells(`I${_Row55}: K${_Row55}`);
                            worksheet.mergeCells(`I${_Row55}: K${_Row55}`); 
                            worksheet.unMergeCells(`V${_Row55}: X${_Row55}`);
                            worksheet.mergeCells(`V${_Row55}: X${_Row55}`); 
                            worksheet.unMergeCells(`AI${_Row55}: AK${_Row55}`);
                            worksheet.mergeCells(`AI${_Row55}: AK${_Row55}`);

                            worksheet.unMergeCells(`I${_Row57}: K${_Row57}`);
                            worksheet.mergeCells(`I${_Row57}: K${_Row57}`); 
                            worksheet.unMergeCells(`V${_Row57}: X${_Row57}`);
                            worksheet.mergeCells(`V${_Row57}: X${_Row57}`); 
                            worksheet.unMergeCells(`AI${_Row57}: AK${_Row57}`);
                            worksheet.mergeCells(`AI${_Row57}: AK${_Row57}`);

                            worksheet.unMergeCells(`I${_Row58}: K${_Row58}`);
                            worksheet.mergeCells(`I${_Row58}: K${_Row58}`); 
                            worksheet.unMergeCells(`V${_Row58}: X${_Row58}`);
                            worksheet.mergeCells(`V${_Row58}: X${_Row58}`); 
                            worksheet.unMergeCells(`AI${_Row58}: AK${_Row58}`);
                            worksheet.mergeCells(`AI${_Row58}: AK${_Row58}`);

                            worksheet.unMergeCells(`I${_Row59}: K${_Row59}`);
                            worksheet.mergeCells(`I${_Row59}: K${_Row59}`); 
                            worksheet.unMergeCells(`V${_Row59}: X${_Row59}`);
                            worksheet.mergeCells(`V${_Row59}: X${_Row59}`); 
                            worksheet.unMergeCells(`AI${_Row59}: AK${_Row59}`);
                            worksheet.mergeCells(`AI${_Row59}: AK${_Row59}`);

                            worksheet.unMergeCells(`I${_Row60}: K${_Row60}`);
                            worksheet.mergeCells(`I${_Row60}: K${_Row60}`); 
                            worksheet.unMergeCells(`V${_Row60}: X${_Row60}`);
                            worksheet.mergeCells(`V${_Row60}: X${_Row60}`); 
                            worksheet.unMergeCells(`AI${_Row60}: AK${_Row60}`);
                            worksheet.mergeCells(`AI${_Row60}: AK${_Row60}`);

                            worksheet.unMergeCells(`I${_Row61}: K${_Row61}`);
                            worksheet.mergeCells(`I${_Row61}: K${_Row61}`); 
                            worksheet.unMergeCells(`V${_Row61}: X${_Row61}`);
                            worksheet.mergeCells(`V${_Row61}: X${_Row61}`); 
                            worksheet.unMergeCells(`AI${_Row61}: AK${_Row61}`);
                            worksheet.mergeCells(`AI${_Row61}: AK${_Row61}`);

                            worksheet.unMergeCells(`E${_Row61}: G${_Row61}`);
                            worksheet.mergeCells(`E${_Row61}: G${_Row61}`); 
                            worksheet.unMergeCells(`R${_Row61}: T${_Row61}`);
                            worksheet.mergeCells(`R${_Row61}: T${_Row61}`); 
                            worksheet.unMergeCells(`AE${_Row61}: AG${_Row61}`);
                            worksheet.mergeCells(`AE${_Row61}: AG${_Row61}`);

                            worksheet.unMergeCells(`I${_Row62}: K${_Row62}`);
                            worksheet.mergeCells(`I${_Row62}: K${_Row62}`); 
                            worksheet.unMergeCells(`V${_Row62}: X${_Row62}`);
                            worksheet.mergeCells(`V${_Row62}: X${_Row62}`); 
                            worksheet.unMergeCells(`AI${_Row62}: AK${_Row62}`);
                            worksheet.mergeCells(`AI${_Row62}: AK${_Row62}`);

                            worksheet.unMergeCells(`F${_Row63}: K${_Row63}`);
                            worksheet.mergeCells(`F${_Row63}: K${_Row63}`); 
                            worksheet.unMergeCells(`S${_Row63}: X${_Row63}`);
                            worksheet.mergeCells(`S${_Row63}: X${_Row63}`); 
                            worksheet.unMergeCells(`AF${_Row63}: AK${_Row63}`);
                            worksheet.mergeCells(`AF${_Row63}: AK${_Row63}`);

                            
                            worksheet.getRow(_Row39).hidden = true;
                            worksheet.getRow(_Row40).hidden = true;
                            worksheet.getRow(_Row66).hidden = true;

                            // switch(mod){
                            switch(count_person){    

                                case 1:{
                                    //insert master
                                    exceljs.getCellByAddress(that, `B${_Row2}`).value = tmpData["AA"];
                                    exceljs.getCellByAddress(that, `L${_Row3}`).value = i+1;
                                    exceljs.getCellByAddress(that, `F${_Row4}`).value = `${tmpData["A0"]} - ${tmpData["A1"]}`;
                                    exceljs.getCellByAddress(that, `F${_Row6}`).value = tmpData["A2"] ;
                                    exceljs.getCellByAddress(that, `F${_Row7}`).value = tmpData["A3"] ;
                                    exceljs.getCellByAddress(that, `F${_Row8}`).value = tmpData["A4"] ;
                                    exceljs.getCellByAddress(that, `F${_Row9}`).value = tmpData["A5"] ;
                                    exceljs.getCellByAddress(that, `F${_Row10}`).value = tmpData["A6"] ;
                                    exceljs.getCellByAddress(that, `F${_Row11}`).value = tmpData["A7"] ;
                                    exceljs.getCellByAddress(that, `F${_Row12}`).value = tmpData["A8"] ;
                                    exceljs.getCellByAddress(that, `F${_Row13}`).value = tmpData["A9"] ;
                                    exceljs.getCellByAddress(that, `F${_Row14}`).value = tmpData["A34"] ;
                                    exceljs.getCellByAddress(that, `F${_Row15}`).value = tmpData["ALLOW_2"] ;
                                    exceljs.getCellByAddress(that, `F${_Row16}`).value = tmpData["ALLOW_3"] ;
                                    exceljs.getCellByAddress(that, `F${_Row17}`).value = tmpData["ALLOW_4"] ;
                                    exceljs.getCellByAddress(that, `F${_Row18}`).value = tmpData["A10"] ;
                                    exceljs.getCellByAddress(that, `J${_Row12}`).value = `đ /  ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `J${_Row13}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `J${_Row14}`).value = `${tmpData["A33"]} năm`;
                                    exceljs.getCellByAddress(that, `J${_Row15}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `J${_Row16}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `J${_Row17}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `J${_Row18}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `D${_Row19}`).value = tmpData["NO_OF_LINES"] ;
                                    exceljs.getCellByAddress(that, `G${_Row19}`).value = tmpData["COEFFICIENT"] ;
                                    exceljs.getCellByAddress(that, `J${_Row19}`).value = `Bậc ${tmpData["LEVEL_ABC"]}`;
                                    exceljs.getCellByAddress(that, `J${_Row20}`).value = tmpData["PRODUCTIVITY_INC"] ;
                                    exceljs.getCellByAddress(that, `D${_Row21}`).value = tmpData["A11"] ;
                                    exceljs.getCellByAddress(that, `J${_Row21}`).value = tmpData["A12"] ;
                                    exceljs.getCellByAddress(that, `J${_Row23}`).value = tmpData["A56"] ;
                                    exceljs.getCellByAddress(that, `D${_Row24}`).value = tmpData["ABS_SUPENSION"] ;
                                    exceljs.getCellByAddress(that, `J${_Row24}`).value = tmpData["ABS_SUPENSION_MT"] ;
                                    exceljs.getCellByAddress(that, `D${_Row25}`).value = tmpData["ABS_QUARANTINE"] ;
                                    exceljs.getCellByAddress(that, `J${_Row25}`).value = tmpData["ABS_QUARANTINE_AMT"] ;
                                    exceljs.getCellByAddress(that, `D${_Row26}`).value = tmpData["A13"] ;
                                    exceljs.getCellByAddress(that, `J${_Row26}`).value = tmpData["A14"] ;
                                    exceljs.getCellByAddress(that, `D${_Row28}`).value = tmpData["A15"] ;
                                    exceljs.getCellByAddress(that, `J${_Row28}`).value = tmpData["A16"] ;
                                    exceljs.getCellByAddress(that, `D${_Row30}`).value = tmpData["A17"] ;
                                    exceljs.getCellByAddress(that, `J${_Row30}`).value = tmpData["A18"] ;
                                    exceljs.getCellByAddress(that, `D${_Row32}`).value = tmpData["A19"] ;
                                    exceljs.getCellByAddress(that, `J${_Row32}`).value = tmpData["A20"] ;
                                    exceljs.getCellByAddress(that, `D${_Row34}`).value = tmpData["A23"] ;
                                    exceljs.getCellByAddress(that, `J${_Row34}`).value = tmpData["A24"] ;
                                    exceljs.getCellByAddress(that, `D${_Row37}`).value = tmpData["A25"] ;
                                    exceljs.getCellByAddress(that, `J${_Row37}`).value = tmpData["A26"] ;
                                    exceljs.getCellByAddress(that, `D${_Row38}`).value = tmpData["A27"] ;
                                    exceljs.getCellByAddress(that, `J${_Row38}`).value = tmpData["A28"] ;
                                    exceljs.getCellByAddress(that, `D${_Row41}`).value = tmpData["A31"] ;
                                    exceljs.getCellByAddress(that, `J${_Row41}`).value = tmpData["A32"] ;
                                    exceljs.getCellByAddress(that, `D${_Row42}`).value = tmpData["A35"] ;
                                    exceljs.getCellByAddress(that, `J${_Row42}`).value = tmpData["A36"] ;
                                    // exceljs.getCellByAddress(that, `D${_Row43}`).value = tmpData["code"] ;
                                    exceljs.getCellByAddress(that, `J${_Row43}`).value = tmpData["A37"] ;
                                    exceljs.getCellByAddress(that, `D${_Row44}`).value = tmpData["A38"] ;
                                    exceljs.getCellByAddress(that, `J${_Row44}`).value = tmpData["A39"] ;
                                    exceljs.getCellByAddress(that, `D${_Row45}`).value = tmpData["A54"] ;
                                    exceljs.getCellByAddress(that, `J${_Row45}`).value = tmpData["A55"] ;
                                    exceljs.getCellByAddress(that, `I${_Row46}`).value = tmpData["A40"] ;
                                    exceljs.getCellByAddress(that, `I${_Row49}`).value = tmpData["A41"] ;
                                    exceljs.getCellByAddress(that, `I${_Row50}`).value = tmpData["A42"] ;
                                    exceljs.getCellByAddress(that, `I${_Row51}`).value = tmpData["A43"] ;
                                    exceljs.getCellByAddress(that, `I${_Row52}`).value = tmpData["A44"] ;
                                    exceljs.getCellByAddress(that, `D${_Row52}`).value = tmpData["A45"] ;
                                    exceljs.getCellByAddress(that, `I${_Row53}`).value = tmpData["A46"] ;
                                    exceljs.getCellByAddress(that, `I${_Row54}`).value = tmpData["A47"] ;
                                    exceljs.getCellByAddress(that, `I${_Row55}`).value = tmpData["A48"] ;
                                    exceljs.getCellByAddress(that, `I${_Row57}`).value = tmpData["A49"] ;
                                    exceljs.getCellByAddress(that, `I${_Row58}`).value = tmpData["P_A_C_E_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `I${_Row59}`).value = tmpData["PCCC_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `I${_Row60}`).value = tmpData["COVID_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `I${_Row61}`).value = tmpData["A50"] ;
                                    exceljs.getCellByAddress(that, `E${_Row61}`).value = tmpData["A53"] ;
                                    exceljs.getCellByAddress(that, `I${_Row62}`).value = tmpData["A51"] ;
                                    exceljs.getCellByAddress(that, `F${_Row63}`).value = tmpData["A52"] ;

                                    break;
                                }
                                case 2:{
                                    //insert master
                                    exceljs.getCellByAddress(that, `O${_Row2}`).value = tmpData["AA"];
                                    exceljs.getCellByAddress(that, `Y${_Row3}`).value = i+1;
                                    exceljs.getCellByAddress(that, `S${_Row4}`).value = `${tmpData["A0"]} - ${tmpData["A1"]}`;
                                    exceljs.getCellByAddress(that, `S${_Row6}`).value = tmpData["A2"] ;
                                    exceljs.getCellByAddress(that, `S${_Row7}`).value = tmpData["A3"] ;
                                    exceljs.getCellByAddress(that, `S${_Row8}`).value = tmpData["A4"] ;
                                    exceljs.getCellByAddress(that, `S${_Row9}`).value = tmpData["A5"] ;
                                    exceljs.getCellByAddress(that, `S${_Row10}`).value = tmpData["A6"] ;
                                    exceljs.getCellByAddress(that, `S${_Row11}`).value = tmpData["A7"] ;
                                    exceljs.getCellByAddress(that, `S${_Row12}`).value = tmpData["A8"] ;
                                    exceljs.getCellByAddress(that, `S${_Row13}`).value = tmpData["A9"] ;
                                    exceljs.getCellByAddress(that, `S${_Row14}`).value = tmpData["A34"] ;
                                    exceljs.getCellByAddress(that, `S${_Row15}`).value = tmpData["ALLOW_2"] ;
                                    exceljs.getCellByAddress(that, `S${_Row16}`).value = tmpData["ALLOW_3"] ;
                                    exceljs.getCellByAddress(that, `S${_Row17}`).value = tmpData["ALLOW_4"] ;
                                    exceljs.getCellByAddress(that, `S${_Row18}`).value = tmpData["A10"] ;
                                    exceljs.getCellByAddress(that, `W${_Row12}`).value = `đ /  ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `W${_Row13}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `W${_Row14}`).value = `${tmpData["A33"]} năm`;
                                    exceljs.getCellByAddress(that, `W${_Row15}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `W${_Row16}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `W${_Row17}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `W${_Row18}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `Q${_Row19}`).value = tmpData["NO_OF_LINES"] ;
                                    exceljs.getCellByAddress(that, `T${_Row19}`).value = tmpData["COEFFICIENT"] ;
                                    exceljs.getCellByAddress(that, `W${_Row19}`).value = `Bậc ${tmpData["LEVEL_ABC"]}`;
                                    exceljs.getCellByAddress(that, `W${_Row20}`).value = tmpData["PRODUCTIVITY_INC"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row21}`).value = tmpData["A11"] ;
                                    exceljs.getCellByAddress(that, `W${_Row21}`).value = tmpData["A12"] ;
                                    exceljs.getCellByAddress(that, `W${_Row23}`).value = tmpData["A56"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row24}`).value = tmpData["ABS_SUPENSION"] ;
                                    exceljs.getCellByAddress(that, `W${_Row24}`).value = tmpData["ABS_SUPENSION_AMT"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row25}`).value = tmpData["ABS_QUARANTINE"] ;
                                    exceljs.getCellByAddress(that, `W${_Row25}`).value = tmpData["ABS_QUARANTINE_AMT"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row26}`).value = tmpData["A13"] ;
                                    exceljs.getCellByAddress(that, `W${_Row26}`).value = tmpData["A14"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row28}`).value = tmpData["A15"] ;
                                    exceljs.getCellByAddress(that, `W${_Row28}`).value = tmpData["A16"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row30}`).value = tmpData["A17"] ;
                                    exceljs.getCellByAddress(that, `W${_Row30}`).value = tmpData["A18"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row32}`).value = tmpData["A19"] ;
                                    exceljs.getCellByAddress(that, `W${_Row32}`).value = tmpData["A20"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row34}`).value = tmpData["A23"] ;
                                    exceljs.getCellByAddress(that, `W${_Row34}`).value = tmpData["A24"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row37}`).value = tmpData["A25"] ;
                                    exceljs.getCellByAddress(that, `W${_Row37}`).value = tmpData["A26"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row38}`).value = tmpData["A27"] ;
                                    exceljs.getCellByAddress(that, `W${_Row38}`).value = tmpData["A28"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row41}`).value = tmpData["A31"] ;
                                    exceljs.getCellByAddress(that, `W${_Row41}`).value = tmpData["A32"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row42}`).value = tmpData["A35"] ;
                                    exceljs.getCellByAddress(that, `W${_Row42}`).value = tmpData["A36"] ;
                                    // exceljs.getCellByAddress(that, `Q${_Row43}`).value = tmpData["code"] ;
                                    exceljs.getCellByAddress(that, `W${_Row43}`).value = tmpData["A37"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row44}`).value = tmpData["A38"] ;
                                    exceljs.getCellByAddress(that, `W${_Row44}`).value = tmpData["A39"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row45}`).value = tmpData["A54"] ;
                                    exceljs.getCellByAddress(that, `W${_Row45}`).value = tmpData["A55"] ;
                                    exceljs.getCellByAddress(that, `V${_Row46}`).value = tmpData["A40"] ;
                                    exceljs.getCellByAddress(that, `V${_Row49}`).value = tmpData["A41"] ;
                                    exceljs.getCellByAddress(that, `V${_Row50}`).value = tmpData["A42"] ;
                                    exceljs.getCellByAddress(that, `V${_Row51}`).value = tmpData["A43"] ;
                                    exceljs.getCellByAddress(that, `V${_Row52}`).value = tmpData["A44"] ;
                                    exceljs.getCellByAddress(that, `Q${_Row52}`).value = tmpData["A45"] ;
                                    exceljs.getCellByAddress(that, `V${_Row53}`).value = tmpData["A46"] ;
                                    exceljs.getCellByAddress(that, `V${_Row54}`).value = tmpData["A47"] ;
                                    exceljs.getCellByAddress(that, `V${_Row55}`).value = tmpData["A48"] ;
                                    exceljs.getCellByAddress(that, `V${_Row57}`).value = tmpData["A49"] ;
                                    exceljs.getCellByAddress(that, `V${_Row58}`).value = tmpData["P_A_C_E_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `V${_Row59}`).value = tmpData["PCCC_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `V${_Row60}`).value = tmpData["COVID_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `V${_Row61}`).value = tmpData["A50"] ;
                                    exceljs.getCellByAddress(that, `R${_Row61}`).value = tmpData["A53"] ;
                                    exceljs.getCellByAddress(that, `V${_Row62}`).value = tmpData["A51"] ;
                                    exceljs.getCellByAddress(that, `S${_Row63}`).value = tmpData["A52"] ;

                                    break;
                                }
                                case 3:{
                                    //insert master
                                    exceljs.getCellByAddress(that, `AB${_Row2}`).value = tmpData["AA"];
                                    exceljs.getCellByAddress(that, `AL${_Row3}`).value = i+1;
                                    exceljs.getCellByAddress(that, `AF${_Row4}`).value = `${tmpData["A0"]} - ${tmpData["A1"]}`;
                                    exceljs.getCellByAddress(that, `AF${_Row6}`).value = tmpData["A2"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row7}`).value = tmpData["A3"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row8}`).value = tmpData["A4"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row9}`).value = tmpData["A5"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row10}`).value = tmpData["A6"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row11}`).value = tmpData["A7"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row12}`).value = tmpData["A8"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row13}`).value = tmpData["A9"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row14}`).value = tmpData["A34"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row15}`).value = tmpData["ALLOW_2"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row16}`).value = tmpData["ALLOW_3"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row17}`).value = tmpData["ALLOW_4"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row18}`).value = tmpData["A18"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row12}`).value = `đ /  ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `AJ${_Row13}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `AJ${_Row14}`).value = `${tmpData["A33"]} năm`;
                                    exceljs.getCellByAddress(that, `AJ${_Row15}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `AJ${_Row16}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `AJ${_Row17}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `AJ${_Row18}`).value = `đ / ${tmpData["DD"]} ngày công`;
                                    exceljs.getCellByAddress(that, `AD${_Row19}`).value = tmpData["NO_OF_LINES"] ;
                                    exceljs.getCellByAddress(that, `AG${_Row19}`).value = tmpData["COEFFICIENT"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row19}`).value = `Bậc ${tmpData["LEVEL_ABC"]}`;
                                    exceljs.getCellByAddress(that, `AJ${_Row20}`).value = tmpData["PRODUCTIVITY_INC"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row21}`).value = tmpData["A11"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row21}`).value = tmpData["A12"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row23}`).value = tmpData["A56"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row24}`).value = tmpData["ABS_SUPENSION"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row24}`).value = tmpData["ABS_SUPENSION_AMT"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row25}`).value = tmpData["ABS_QUARANTINE"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row25}`).value = tmpData["ABS_QUARANTINE_AMT"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row26}`).value = tmpData["A13"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row26}`).value = tmpData["A14"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row28}`).value = tmpData["A15"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row28}`).value = tmpData["A16"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row30}`).value = tmpData["A17"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row30}`).value = tmpData["A18"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row32}`).value = tmpData["A19"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row32}`).value = tmpData["A20"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row34}`).value = tmpData["A23"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row34}`).value = tmpData["A24"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row37}`).value = tmpData["A25"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row37}`).value = tmpData["A26"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row38}`).value = tmpData["A27"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row38}`).value = tmpData["A28"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row41}`).value = tmpData["A31"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row41}`).value = tmpData["A32"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row42}`).value = tmpData["A35"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row42}`).value = tmpData["A36"] ;
                                    // exceljs.getCellByAddress(that, `AD${_Row43}`).value = tmpData["code"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row43}`).value = tmpData["A37"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row44}`).value = tmpData["A38"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row44}`).value = tmpData["A39"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row45}`).value = tmpData["A54"] ;
                                    exceljs.getCellByAddress(that, `AJ${_Row45}`).value = tmpData["A55"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row46}`).value = tmpData["A40"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row49}`).value = tmpData["A41"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row50}`).value = tmpData["A42"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row51}`).value = tmpData["A43"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row52}`).value = tmpData["A44"] ;
                                    exceljs.getCellByAddress(that, `AD${_Row52}`).value = tmpData["A45"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row53}`).value = tmpData["A46"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row54}`).value = tmpData["A47"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row55}`).value = tmpData["A48"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row57}`).value = tmpData["A49"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row58}`).value = tmpData["P_A_C_E_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row59}`).value = tmpData["PCCC_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row60}`).value = tmpData["COVID_SUPPORT"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row61}`).value = tmpData["A50"] ;
                                    exceljs.getCellByAddress(that, `AE${_Row61}`).value = tmpData["A53"] ;
                                    exceljs.getCellByAddress(that, `AI${_Row62}`).value = tmpData["A51"] ;
                                    exceljs.getCellByAddress(that, `AF${_Row63}`).value = tmpData["A52"] ;
                                   
                                    break;
                                }
                            }

                            count_person = count_person +1;

                            if (i==dataMaster.length -1){
                                switch (dataMaster.length % 3){
                                    case 1:{
                                                exceljs.getCellByAddress(that, `O${_Row2}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `Y${_Row3}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row4}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row6}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row7}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row8}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row9}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row10}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row11}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row12}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row13}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row14}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row15}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row16}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row17}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row18}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row12}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row13}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row14}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row15}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row16}`).value ="" ;
                                                exceljs.getCellByAddress(that, `W${_Row17}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row18}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row19}`).value = "" ;
                                                exceljs.getCellByAddress(that, `T${_Row19}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row19}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row20}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row21}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row21}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row23}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row24}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row24}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row25}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row25}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row26}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row26}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row28}`).value ="" ;
                                                exceljs.getCellByAddress(that, `W${_Row28}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row30}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row30}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row32}`).value ="" ;
                                                exceljs.getCellByAddress(that, `W${_Row32}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row34}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row34}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row37}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row37}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row38}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row38}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row41}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row41}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row42}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row42}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row43}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row43}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row44}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row44}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row45}`).value = "" ;
                                                exceljs.getCellByAddress(that, `W${_Row45}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row46}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row49}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row50}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row51}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row52}`).value = "" ;
                                                exceljs.getCellByAddress(that, `Q${_Row52}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row53}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row54}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row55}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row57}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row58}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row59}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row60}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row61}`).value = "" ;
                                                exceljs.getCellByAddress(that, `R${_Row61}`).value = "" ;
                                                exceljs.getCellByAddress(that, `V${_Row62}`).value = "" ;
                                                exceljs.getCellByAddress(that, `S${_Row63}`).value = "" ;

                                                //////////////////////////////////////////////////////////
                                                
                                                exceljs.getCellByAddress(that, `AB${_Row2}`).value = "" ;
                                                exceljs.getCellByAddress(that, `AL${_Row3}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row4}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row6}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row7}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row8}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row9}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row10}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row11}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row12}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row13}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row14}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row15}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row16}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row17}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row18}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row12}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row13}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row14}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row15}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row16}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row17}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row18}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row19}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AG${_Row19}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row19}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row20}`).value = "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row21}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row21}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row23}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row24}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row24}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row25}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row25}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row26}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row26}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row28}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row28}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row30}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row30}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row32}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row32}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row34}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row34}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row37}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row37}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row38}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row38}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row41}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row41}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row42}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row42}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row43}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row43}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row44}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row44}`).value = "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row45}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row45}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row46}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row49}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row50}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row51}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row52}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row52}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row53}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row54}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row55}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row57}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row58}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row59}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row60}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row61}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AE${_Row61}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row62}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row63}`).value =  "" ;
                                        break;
                                    }
                                    case 2:{
                                                exceljs.getCellByAddress(that, `AL${_Row3}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row4}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row6}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row7}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row8}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row9}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row10}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row11}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row12}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row13}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row14}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row15}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row16}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row17}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row18}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row12}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row13}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row14}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row15}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row16}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row17}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row18}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row19}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AG${_Row19}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row19}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row20}`).value = "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row21}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row21}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row23}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row24}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row24}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row25}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row25}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row26}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row26}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row28}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row28}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row30}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row30}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row32}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row32}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row34}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row34}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row37}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row37}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row38}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row38}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row41}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row41}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row42}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row42}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row43}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row43}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row44}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row44}`).value = "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row45}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AJ${_Row45}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row46}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row49}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row50}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row51}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row52}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AD${_Row52}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row53}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row54}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row55}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row57}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row58}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row59}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row60}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row61}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AE${_Row61}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AI${_Row62}`).value =  "" ;
                                                exceljs.getCellByAddress(that, `AF${_Row63}`).value =  "" ;

                                                break;
                                            }
                                }
                            }
                    }
                    

                } 
                else {
                    that.showNotification("danger", that.$t("no_data_found"), "", 4000);
                    return;
                }

                //download file excel sau khi xu ly xong
                await exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");
                break;
            }
 
        }
        if (excel == null) 
            { return}
        if(!report_path) {
            that.showNotification(
                "danger",
                that.$t("please_select_report"),
                "",
                4000
                );
            return;
            }

        that.isProcessing = true;

        const res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
        if(res && res.size > 0){
            that._ExcelSaveAs(res, report_name); 
            } 
        else {
            that.showNotification( "danger", that.$t("fail_to_export_report"), "", 4000 );
            }
            that.isProcessing = false;
 
    },

}

export default _1031160; 




