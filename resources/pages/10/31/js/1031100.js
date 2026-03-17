import moment from "moment"
let _1031100 = {
    reportList1: [
        { CODE: '06', NAME: 'Salary Income Tax Final', PATH: 'report/10/31/standard/1031100_salary_PIT_finalize_year.xlsx'},
        { CODE: '10', NAME: 'Salary Income Tax Final (Period)', PATH: 'report/10/31/standard/1031100_salary_PIT_finalize_year_period.xlsx'},
        { CODE: '03', NAME: 'PIT Declaration', PATH: 'report/10/31/standard/1031100_pit_declaration.xlsx'},
        { CODE: '04', NAME: 'PIT Rate Detail', PATH: 'report/10/31/standard/1031100_pit_rate_detail.xlsx'},
        { CODE: '01', NAME: 'Family Deduction Detail', PATH: 'report/10/31/standard/1031100_family_deduction_detail.xlsx'},
        { CODE: '05', NAME: 'Poa List', PATH: 'report/10/31/standard/1031100_poa_list.xlsx'},
        { CODE: '08', NAME: 'POA Individual', PATH: 'report/10/31/standard/rpt_10311000_poa_individual.docx'},
        { CODE: '02', NAME: 'PIT Certification', PATH: 'report/10/31/standard/1031100_pit_certificate.xlsx'},
        { CODE: '07', NAME: 'Income Confirmation Letter', PATH: 'report/10/31/standard/1031100_income_confirmation_letter.xlsx'},
        { CODE: '09', NAME: 'PIT Slip', PATH: 'report/10/31/standard/rpt_1031110_pit_slip.xlsx'},
        
    ],

    reportList2: [
        { CODE: '01', NAME: 'REPORT 1', PATH: 'report/10/31/standard/RPT2.xlsx'},
        { CODE: '02', NAME: 'REPORT 2', PATH: 'report/10/31/standard/RPT2.xlsx'},
    ],

    //vng-207 20230325=============================================
    // report income confirmation letter

    printIncomeConfirmLetter: async(that, reportInfo) => {
        let selectedDataGrid = that.$refs.idGridPF.onSelectedData();

        if(selectedDataGrid && !Array.isArray(selectedDataGrid)) {
            selectedDataGrid = [selectedDataGrid];
        } 

        if(!!!selectedDataGrid || selectedDataGrid?.length <= 0) return; 
        

        let selectedEmp = selectedDataGrid.map((q) => q["THR_EMP_PK"]);
        let p_thr_emp_pk = selectedEmp.join(",");

        let dso =  { type: 'grid', selpro: 'hr_rpt_1031100_inc_letter', para: [p_thr_emp_pk, that.selectedYear1] };
        let dsoSingature =   { type: 'grid', selpro: 'hr_rpt_1031100_inc_letter_sign', para: null };

        let data = await that._dsoCall(dso, 'select', false);
        let dataSingature = await that._dsoCall(dsoSingature, 'select', false);

        if(data && data.length <= 0)  {
            that.showNotification("warning", that.$t("no_data_found"), "", 4000);
            return;
        }

        that.isProcessing = true;

        let exceljs =  require("@/plugins/exceljs.js");
        if(!!exceljs) {
            exceljs = exceljs.default;
        }
        await exceljs.createWorkbook(that, reportInfo.PATH);
        let worksheet = exceljs.worksheet();  

        exceljs.insertRange2(that, "A1:H45", data, false, true, true, 1);

        //insert signature
        console.log("dataSingature", dataSingature);
        if(dataSingature?.length > 0) {
            dataSingature = dataSingature[0].DATA.data;
            let imgID = exceljs.insertImage(that, dataSingature);
            
            for(let idx in data) {
                try {
                    if(imgID) {
                        worksheet.addImage(imgID, {
                            tl:{col: 2.6, row: 32+(idx*45) + 0.1 },
                            br:{col: 5, row: 40+(idx*45) }
                        });
                    }
                }
                catch{}
            }
            
        }

        await exceljs.dowloadWorkbook(that,  `${reportInfo.NAME}.xlsx`);

        that.isProcessing = false;
    },

    printPOAIndividual: async(that, reportInfo) => {
        let selectedDataGrid = that.$refs.idGridPF.onSelectedData();

        if(selectedDataGrid && !Array.isArray(selectedDataGrid)) {
            selectedDataGrid = [selectedDataGrid];
        } 

        if(!!!selectedDataGrid || selectedDataGrid?.length <= 0) return; 
        

        let selectedPK = selectedDataGrid.map((q) => q["PK"]);
        let p_pks = selectedPK.join(",");

        that.isProcessing = true;
        let docx = {
            KEY: "",
            proc: "hr_rpt_1031100_poa_individual",
            params: [p_pks],
        };

        let res = null;
        res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  reportInfo.PATH ,doc: JSON.stringify(docx), reporttype:"word"  } }  );

        if(res && res.size > 0){
            that._ExcelSaveAs(res, `${reportInfo.NAME}.docx`); 
        } else {
            that.showNotification( "danger", that.$t("fail_to_export_report"), "", 4000 );
        }


        that.isProcessing = false;
    },

    printPITSlip: async(that, reportInfo) =>{
        let selectedDataGrid = that.$refs.idGridPF.onSelectedData(false);

        if(selectedDataGrid && !Array.isArray(selectedDataGrid)) {
            selectedDataGrid = [selectedDataGrid];
        } 

        if(!!!selectedDataGrid || selectedDataGrid?.length <= 0) {
            selectedDataGrid = [];
        }; 
        
        let paramSearch = [that.selectedCompany,that.selectedOrg1,that.selectedGroup1, that.selectedNation1, that.selectedStatus1, that.selectedEmployeeType1, that.searchText1, 
            that.selectedJoinFrom1, that.selectedJoinTo1, that.selectedLeftFrom1, that.selectedLeftTo1,that.selectedYear1,
             that.selectedInvoiceNo,that.selectedInvoiceFrom,that.selectedInvoiceTo, that.selectedPoa, that.selectedByhand1 ];

        let selectedEmp = selectedDataGrid.map((q) => q["PK"]);
        let p_thr_emp_pk = selectedEmp.join(",");

        let dso =  { type: 'grid', selpro: 'HR_RPT_1031100_PIT_SLIP', para: [...paramSearch, p_thr_emp_pk] };

        let data = await that._dsoCall(dso, 'select', false);

        if(data && data.length <= 0)  {
            that.showNotification("warning", that.$t("no_data_found"), "", 4000);
            return;
        }

        that.isProcessing = true;

        let exceljs =  require("@/plugins/exceljs.js");
        if(!!exceljs) {
            exceljs = exceljs.default;
        }
        await exceljs.createWorkbook(that, reportInfo.PATH);
        let worksheet = exceljs.worksheet();  

        exceljs.insertRange2(that, "A1:E38", data, false, true, true, 1);

        await exceljs.dowloadWorkbook(that,  `${reportInfo.NAME}.xlsx`);

        that.isProcessing = false;
    },

    
    print1: async (that,reportInfo, p_tco_com_pk,p_year, para) => {

        let excel = [];
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.PATH;
        let report_name = `${reportInfo.NAME}.xlsx`;
         
        switch (report_no) {

            case "01": {
                excel = [
                    {
                        sheet: 1,
                        insertRange: [
                            { range: "A1:M26", proc: "hr_rpt_1031100_company_info", params: [p_tco_com_pk,p_year], imageColumns: [], stringColumns: []},
                        ],
                        insertRows: [
                            {   
                              startRow: 12, proc: "hr_rpt_family_deduction", params:[...para], dateColumns: [] , stringColumns: [],
                            }
                          ],

                    },
                ];
                break;
            }

            case "03":{
                excel = [
                    {
                        sheet: 1,
                        insertRange: [
                            { range: "A1:U62", proc: "hr_rpt_1031100_pit_declaration", params: [p_tco_com_pk,p_year], imageColumns: [], stringColumns: []},
                        ],
                    },
                ];
                break;

            }

            case "04": {
                excel = null;

                let dso =  {type: 'grid', selpro: 'hr_rpt_1031100_pit_rate_detail', para: [p_tco_com_pk,p_year] };
                let datas = await that._dsoCall(dso, 'select', false);

                if(datas && datas.length <= 0)  {
                    that.showNotification("warning", that.$t("no_data_found"), "", 4000);
                    return;
                }

                let exceljs =  require("@/plugins/exceljs.js");
                if(!!exceljs) {
                    exceljs = exceljs.default;
                }
                await exceljs.createWorkbook(that, report_path);

                exceljs.setWorksheet("Sheet1");
                let _worksheet = exceljs.worksheet();

                let startRow=13;
                let totalRow = startRow + datas.length;
                let totalData = {TOTAL_TEXT: "TỔNG CỘNG"};

                let keys = Object.keys(datas[0]);
                keys.forEach(key => {
                    let vals = datas.map( q =>  (  isNaN(q[key]) ||  q[key]== null  ) ? 0 :  q[key]  );
                    let sumVal = that._Total(vals);
                    totalData[key] = sumVal;
                })

                
                let dsoComp = {type: 'grid', selpro: 'hr_rpt_1031100_company_info', para: [p_tco_com_pk,p_year] };
                let dataComp = await that._dsoCall(dsoComp, 'select', false);
                let header = { ...dataComp[0]};

                exceljs.insertRange(that, "A1:X24",header );    
                exceljs.insertRows(that,startRow, datas);
                exceljs.insertRowData(that, totalRow, totalData);
                 _worksheet.mergeCells(`A${totalRow}:G${totalRow}`);
                
                let _cells=exceljs.getCells(that,totalRow,1,23);
                exceljs.addStyles (that,'cell',_cells, {
                                             fill: {
                                                 type: 'pattern',
                                                 pattern:'solid',
                                                 fgColor:{ argb:'DDDDDD'}
                                             }
                                             
                          });


                ///////////////////////////////////////////////
                exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");


               
                break;
            }

            case "05": {
                excel = [
                    {
                        sheet: 1,
                        insertRange: [
                            { range: "A1:M22", proc: "hr_rpt_1031100_company_info", params: [p_tco_com_pk,p_year], imageColumns: [], stringColumns: []},
                        ],

                        insertRows: [
                            {   
                              startRow: 16, proc: "hr_rpt_1031100_poa_list", params: [p_tco_com_pk,p_year], dateColumns: [] , stringColumns: [],
                            }
                          ],

                    },
                ];
                break;
            }
        }

        if (excel == null) 
        { return;}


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

    print: async (that,reportInfo, p_search) => {
        let excel = [];
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.PATH;
        let report_name = `${reportInfo.NAME}.xlsx`;
        let p_param = p_search;
        
        let p_year = p_search[11];

        let exceljs =  require("@/plugins/exceljs.js");
        if(!!exceljs) {
            exceljs = exceljs.default;
        }

        
        switch (report_no) {
            
            case "02": {     
                excel = null;
                
 
                await exceljs.createWorkbook(that, report_path);
                let worksheet = exceljs.worksheet();  

                const dsoMaster = {
                    type: 'grid',
                    selpro: 'hr_rpt_1031100_pit_cert',
                    para: p_param
                };

                let dataMaster = await that._dsoCall(dsoMaster, 'select', false);

                if( dataMaster.length > 0) {
                    exceljs.insertRange2(that, "A1:R58", dataMaster, false, true, true, 1);
                }  else {
                    that.showNotification( "danger", that.$t("no_data_found"), "", 4000 );
                    return;
                }

                //download file excel sau khi xu ly xong
                await exceljs.dowloadWorkbook(that,  report_name);
                break;
            }

            case "06":{
                excel = null;
                that.isProcessing = true;
                const dso_master = {
                            type: 'list',
                            selpro: 'HR_1031100_SAL_PIT_MASTER',
                            para: [...p_param]
                };         

                const dso_detail = {
                    type: 'list',
                    selpro: 'HR_1031100_SAL_PIT_DETAIL_2',
                    para: [...p_param]
                };

                let _datas_master = await that._dsoCall(dso_master, 'select', false);

                if(_datas_master && _datas_master.length <= 0)  {
                    that.showNotification("warning", that.$t("no_data_found"), "", 4000);
                    return;
                }

                
 
                await exceljs.createWorkbook(that, report_path);

                let _datas_detail = await that._dsoCall(dso_detail, 'select', false); 
                
                let startRow = 8;
                let _worksheet = exceljs.worksheet();
                let groupMaster = Array.from( new Set(   Array.from( _datas_master, x => x["THR_EMP_PK"] ) ) );
                const numFmtStr = '_(""* #,##0_);_(""* (#,##0);_(""* "-"??_);_(@_)';
                let cols = _worksheet.getRow(startRow).values;

                let currIdx = 8;
                for(let idx = 0; idx < _datas_master.length; idx++) {
                    let master = _datas_master[idx];
                    master.ROW_NUM = idx+1;
                    let values = [];
                    let values2 = [];
                    let cells =[];
                    

                    cols.forEach( (col, i) =>{
                        try {  values[i] = master[col];  }catch{}
                    } );

                    _worksheet.getRow(currIdx).values = values ;
                    cells = exceljs.getCells(that, currIdx, 1, 56);

                    cells.forEach((c, _) => { 
                        c.style.font = { bold: true, size: 12, name:  "Times New Roman"};  
                        if(_ > 11)  c.numFmt = numFmtStr;
                        c.border = {  left: {style:'thin', color: {argb:'000000'}}, right: {style:'thin', color: {argb:'000000'}},  top: {style:'thin', color: {argb:'000000'}},   bottom: {style:'thin', color: {argb:'000000'}} }
                    });

                    
                    let details = _datas_detail.filter( q=> q.THR_EMP_PK == master.THR_EMP_PK);
                    for(let _idx = 0; _idx < details.length; _idx++) {
                        currIdx++;
                        let detail = details[_idx];

                        cols.forEach( (col, i) =>{
                            try { values2[i] = detail[col]; }catch{}
                        } );
                        _worksheet.getRow(currIdx).values = values2 ;

                        

                        cells = exceljs.getCells(that, currIdx, 1, 56);
                        cells.forEach( (c, _) => { 
                            if(_ > 11)  c.numFmt = numFmtStr;
                            c.border = {  left: {style:'thin', color: {argb:'000000'}}, right: {style:'thin', color: {argb:'000000'}},  top: {style:'thin', color: {argb:'000000'}},   bottom: {style:'thin', color: {argb:'000000'}} }
                        });
                    }

                    currIdx++;
                }

                //row sum;
                let cells = exceljs.getCells(that, currIdx, 1, 56);
                cells.forEach( (c, idx)=> {
                    c.style.font = { bold: true, size: 12, name:  "Times New Roman"}; 
                    c.border = {  left: {style:'thin', color: {argb:'000000'}}, right: {style:'thin', color: {argb:'000000'}},  top: {style:'thin', color: {argb:'000000'}},   bottom: {style:'thin', color: {argb:'000000'}} }
                    if(idx >=  11) {
                        c.numFmt = numFmtStr;
                        let column = cols[idx+1];
                        let columnValue= _datas_master.map(a => (isNaN(a[column]) || a[column] == null) ? 0 : parseFloat(a[column]) );
                        c.value = that._Total(columnValue)
                    }
                } );

                exceljs.getCellByAddress(that, `A${currIdx}`).value = `TỔNG CỘNG ${groupMaster.length} NHÂN VIÊN`;
                _worksheet.mergeCells(`A${currIdx}:L${currIdx}`);
                await exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");
                
                that.isProcessing = false;
				break;
            }

            case "10":{
                excel = null;
                that.isProcessing = true;        

                const dso_detail = {
                    type: 'list',
                    selpro: 'HR_1031100_SAL_PIT_DETAIL_v2',
                    para: [...p_param, that.selectedFromMonthRpt, that.selectedToMonthRpt]
                };

 
                await exceljs.createWorkbook(that, report_path);

                let _datas_detail = await that._dsoCall(dso_detail, 'select', false); 
                let _datas_master = _datas_detail.filter(q => q["W_MONTH"] == null);
                
                let startRow = 8;
                let _worksheet = exceljs.worksheet();
                const numFmtStr = '_(""* #,##0_);_(""* (#,##0);_(""* "-"??_);_(@_)';
                let cols = _worksheet.getRow(startRow).values;

                let currIdx = startRow;
                let empIdx = 1;

                for(let _idx = 0; _idx < _datas_detail.length; _idx++) {
                    let values2 = [];
                    let cells =[];
                    let detail = _datas_detail[_idx];
                    cols.forEach( (col, i) =>{
                        try { values2[i] = detail[col]; }catch{}
                    } );

                    _worksheet.getRow(currIdx).values = values2 ;
                    cells = exceljs.getCells(that, currIdx, 1, 56);
                    cells.forEach( (c, _) => {          
                        if(detail["W_MONTH"] == null)  {
                            c.style.font = { bold: true, size: 12, name:  "Times New Roman"}; 
                        } else {
                            c.style.font = { name:  "Times New Roman"}; 
                        }

                        if(_ > 11)  c.numFmt = numFmtStr;
                        c.border = {  left: {style:'thin', color: {argb:'000000'}}, right: {style:'thin', color: {argb:'000000'}},  top: {style:'thin', color: {argb:'000000'}},   bottom: {style:'thin', color: {argb:'000000'}} }
                    });

                    if(detail["W_MONTH"] == null)  {
                        _worksheet.getRow(currIdx).getCell(1).value = empIdx++;
                    }


                    currIdx++;
                }

                currIdx--;

                //row sum;
                let cells = exceljs.getCells(that, currIdx, 1, 56);
                cells.forEach( (c, idx)=> {
                    c.style.font = { bold: true, size: 12, name:  "Times New Roman"}; 
                    c.border = {  left: {style:'thin', color: {argb:'000000'}}, right: {style:'thin', color: {argb:'000000'}},  top: {style:'thin', color: {argb:'000000'}},   bottom: {style:'thin', color: {argb:'000000'}} }
                } );

                //num of emp 
                let numOfEmp = _datas_master.length - 1; //group by rollup nen co 1 dong tong
                exceljs.getCellByAddress(that, `A${currIdx}`).value = `TỔNG CỘNG ${numOfEmp} NHÂN VIÊN`;
                _worksheet.mergeCells(`A${currIdx}:L${currIdx}`);
                await exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");
                
                that.isProcessing = false;
				break;
            }
            
        }


        if (excel == null) 
            { return;}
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

export default _1031100; 






