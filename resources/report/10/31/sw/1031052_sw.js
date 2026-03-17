let reportList= [   
    { CODE: '20', NAME: '20 - Payroll Total', REPORT_PATH: 'report/10/31/sw/1031052_PAYROLL_TOTAL_SW.xlsx'}, 
    { CODE: '21', NAME: '21 - Payroll 1', REPORT_PATH: 'report/10/31/sw/1031052_PAYROLL_1_SW.xlsx'}, 
    { CODE: '22', NAME: '22 - Payroll 2', REPORT_PATH: 'report/10/31/sw/1031052_PAYROLL_2_SW.xlsx'}, 
    { CODE: '23', NAME: '23 - Payslip', REPORT_PATH: 'report/10/31/sw/1031052_PAYSLIP_SW1.xlsx'}, 
    { CODE: '24', NAME: '24 - Payment By Bank', REPORT_PATH: 'report/10/31/sw/1031052_payment_bank_sw.xlsx'}, 
    { CODE: '25', NAME: '25 - Payslip OT', REPORT_PATH: 'report/10/31/sw/1031052_OT_PAYSLIP_SW.xlsx'}, 
    // { CODE: '26', NAME: '26 - Payroll Summary', REPORT_PATH: 'report/10/31/sw/1031052_payroll_summary_report.xlsx'}, 
    // { CODE: '27', NAME: '27 - Payroll Summary By SEQ', REPORT_PATH: 'report/10/31/sw/1031052_payroll_summary_report_seq.xlsx'}, 
    // { CODE: '28', NAME: '28 - Payroll Total By SEQ', REPORT_PATH: 'report/10/31/sw/1031052_PAYROLL_TOTAL_SW.xlsx'}, 
    // { CODE: '29', NAME: '29 - Payroll 1 By SEQ', REPORT_PATH: 'report/10/31/sw/1031052_PAYROLL_1_SW.xlsx'}, 
    // { CODE: '30', NAME: '30 - Payroll 2 By SEQ', REPORT_PATH: 'report/10/31/sw/1031052_PAYROLL_2_SW.xlsx'}, 
];

let _1031052_sw = {
    getReportList: async (that) =>{
        await prepareCommonData(that);
        return reportList;
    },

    print: async(that, selectedReport) => {
        let excel = null;
        let reportInfo = reportList.find(x => x.CODE === selectedReport);
        let p_param = [that.selectedOrg, that.selectedType, that.selectedEmpPK, that.selectedMonth, that.selectedPeriod];
        let p_param_extra = [];

        let report_path = reportInfo.REPORT_PATH;
        let report_name = reportInfo.NAME+".xlsx";

        switch(selectedReport) {
            case '20' : {
                excel = [
                    {
                        sheet: 1,
                        insertRange: [ { range: "A1:BZ6", proc: "hr_rpt_1030050_company_info", params: [that.selectedCompany, that.selectedMonth]  },  ],
                        insertRows: [
                        {   
                            startRow: 9, proc: "hr_rpt_1031052_PAYROLL_SUM_SW", params: [...p_param], dateColumns: ["LEFT_DT" ] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID", "ACCOUNT" ],
                            param_extra: [...p_param_extra],
                            total: [
                                {   column: null, isDisplay: true, type: "SUM", text: "TỔNG CỘNG", isMerge: true, isGrandTotal: true , font: {  size: 7, bold: true } , merge: { from: 1, to: 6 } 
                                    , fill: {
                                        type: 'pattern',
                                        pattern:'solid',
                                        fgColor:{ argb: 'badeff'},
                                        bgColor:{ argb: 'badeff'}
                                    }  }, //"Grand total: $[1] record(s) "
                            ]
                        }
                        ],
                    }
                ];

                break;
            }


            case '21' : {
                excel = [
                    {
                        sheet: 1,
                        insertRange: [ { range: "A1:BQ6", proc: "hr_rpt_1030050_company_info", params: [that.selectedCompany, that.selectedMonth]  },  ],
                        insertRows: [
                        {   
                            startRow: 9, proc: "hr_rpt_1031052_PAYROLL_1_SW", params: [...p_param], dateColumns: ["LEFT_DT" ] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID", "ACCOUNT"],
                            param_extra: [...p_param_extra],
                            total: [
                                {   column: null, isDisplay: true, type: "SUM", text: "TỔNG CỘNG", isMerge: true, isGrandTotal: true , font: {  size: 7, bold: true } , merge: { from: 1, to: 6 } 
                                    , fill: {
                                        type: 'pattern',
                                        pattern:'solid',
                                        fgColor:{ argb: 'badeff'},
                                        bgColor:{ argb: 'badeff'}
                                    }  }, //"Grand total: $[1] record(s) "
                            ]
                        }
                        ],
                    },
                ];

                break;
            }

            case '22' : {
                excel = [
                    {
                        sheet: 1,
                        insertRange: [ { range: "A1:AV6", proc: "hr_rpt_1030050_company_info", params:[that.selectedCompany, that.selectedMonth]  },  ],
                        insertRows: [
                        {   
                            startRow: 9, proc: "hr_rpt_1031052_PAYROLL_2_SW", params: [...p_param], dateColumns: ["LEFT_DT" ] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID", "ACCOUNT" ],
                            param_extra: [...p_param_extra],
                            total: [
                                {   column: null, isDisplay: true, type: "SUM", text: "TỔNG CỘNG", isMerge: true, isGrandTotal: true , font: {  size: 7, bold: true } , merge: { from: 1, to: 6 } 
                                    , fill: {
                                        type: 'pattern',
                                        pattern:'solid',
                                        fgColor:{ argb: 'badeff'},
                                        bgColor:{ argb: 'badeff'}
                                    }  }, //"Grand total: $[1] record(s) "
                            ]
                        }
                        ],
                    },
                ];
                break;
            }

            case '23' : { // payslip
                excel = [
                    {
                        sheet: 1,
                        insertRange2: [ 
                            { range: "A1:I53", pageBreak: true, dataPerPage: 1 , proc: "hr_rpt_1031052_PAYSLIP_SW", params: [...p_param],param_extra: [...p_param_extra], dateColumns: [ ] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID", "ACCOUNT" ], },  
                        ],
                    },
                ];
                break;
            }

            case '24': { // bank
                excel = [
                  //sheet1
                    {
                        sheet: 1,
                        insertRange: [
                            { range: "A1:I21", proc: "hr_rpt_1030050_company_info", params: [that.selectedCompany, that.selectedMonth]  },//header
                        ],
                        insertRows: [
                            {   
                                sequence: "break",
                                startRow: 11, proc: "hr_rpt_1031052_bank_sw_1", params: [...p_param] ,
                                param_extra: [...p_param_extra],
                                total: [
                                    {   column: null, isDisplay: true, type: "SUM", text: that.$t("TOTAL"), isMerge: true, isGrandTotal: true , font: {  size: 15, bold: true } , merge: { from: 1, to: 4 }  }, //"Grand total: $[1] record(s) "
                                ]
                            }
                        ],
                    },
                    //sheet2
                    {
                        sheet: 2,
                        insertRange: [
                            { range: "A1:I21", proc: "hr_rpt_1030050_company_info", params: [that.selectedCompany, that.selectedMonth]  },//header
                        ],
                        insertRows: [
                        {   
                            sequence: "break",
                            startRow: 11, proc: "hr_rpt_1031052_bank_sw_2", params: [...p_param] ,
                            param_extra: [...p_param_extra],
                            total: [
                                {   column: null, isDisplay: true, type: "SUM", text: that.$t("TOTAL"), isMerge: true, isGrandTotal: true , font: {  size: 15, bold: true } , merge: { from: 1, to: 4 }  }, //"Grand total: $[1] record(s) "
                            ]
                        }
                        ],
                    },
                    //sheet3
                    {
                        sheet: 3,
                        insertRange: [
                            { range: "A1:I21", proc: "hr_rpt_1030050_company_info", params: [that.selectedCompany, that.selectedMonth]  },//header
                        ],
                        insertRows: [
                        {   
                            sequence: "break",
                            startRow: 11, proc: "hr_rpt_1031052_bank_sw_3", params: [...p_param] ,
                            param_extra: [...p_param_extra],
                            total: [
                                {   column: null, isDisplay: true, type: "SUM", text: that.$t("TOTAL"), isMerge: true, isGrandTotal: true , font: {  size: 15, bold: true } , merge: { from: 1, to: 4 }  }, //"Grand total: $[1] record(s) "
                            ]
                        }
                        ],
                    },
                ];
                break;
            }

            case '25' : { // payslip ot
                excel = [
                    {
                        sheet: 1,
                        insertRange2: [ 
                            { range: "A1:I36", pageBreak: true , proc: "hr_rpt_1030050_payslip_sw_2", params: [...p_param],param_extra: [...p_param_extra], dateColumns: [ ] , stringColumns: [ "EMP_ID", "ID_NUM","OLD_ID", "ACCOUNT" ], },  
                        ],
                    },
                ];
                break;
            }
        }

        const res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );

        if(res && res.size > 0){
            that._ExcelSaveAs(res, report_name); 
            that.salaryStatus = that.$t("complete");
        } else {
            that.showNotification( "danger", that.$t("fail_to_export_report"), "", 4000 );
            that.salaryStatus = that.$t("fail_to_export_report");
        }
    },

    readExcel: async (that, selectedReport) => {
		let reportInfo = reportList.find(x => x.CODE === that.selectedReport);
		let headers = [];
        let selpro ="";

		switch(selectedReport) {
            case "20": {
                headers = await readExcelPayrollTotal( that, reportInfo);
                selpro = "hr_rpt_1031052_PAYROLL_SUM_SW";
                break;
            }
            case "21": {
                headers = await readExcelPayroll1( that, reportInfo)
                selpro = "hr_rpt_1031052_PAYROLL_1_SW";
                break;
            }
            case "22": {
                headers = await readExcelPayroll2( that, reportInfo)
                selpro = "hr_rpt_1031052_PAYROLL_2_SW";
                break;
            }
        }

		return {
			header: headers,
			selpro: selpro
		};
    },
}


let prepareCommonData = async (that) => {
    
};


let readExcelPayrollTotal = async(that, reportInfo) =>{
	let exceljs =  require("@/plugins/exceljs.js");
	if(!!exceljs) {
		exceljs = exceljs.default;
	}
    await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);

    let worksheet = exceljs.worksheet();
    let rowHeader = 7;
	let startRow = 9;
    let hiddenCols = [];

	let headerTitle = worksheet.getRow(rowHeader).values;
	let headerField = worksheet.getRow(startRow).values;

	let headers = [];
	let fixed = 3;
	let stringField = ["INDEX", "EMP_ID", "FULL_NAME", "SEX", "PERSONAL_ID", "DEPT_NM", "DIV_NM", "POS_TYPE", "ACCOUNT", "BIRTH_DT", "JOIN_DT"];
	let dateField = [];
	for(let i = 0; i < headerField.length; i++){
		let _field = headerField[i];
		let _title  = headerTitle[i];
		let _header = {};   
		let existedIdx = headers.findIndex( q => q["field"] == _field) ;

		if(_field == undefined || _field == "" || existedIdx >= 0) continue;
		if(typeof _title == "object") {
			if(_title.hasOwnProperty("richText")) {
				let _titleTmp = "";
				_title.richText.forEach( q => {
					_titleTmp+= q["text"] + " " ;
				} );
				_title = _titleTmp;
			}
		}

		_header = { title: _title ? _title+"" : _field,  field:  _field == "NO" ? "INDEX" : _field,  type: "", editable: false, hidden: hiddenCols.includes(_field), isAdditionColumn: true  };
		_header.type = stringField.includes(_field) ? 'text' : ( dateField.includes(_field) ? "date" : "number" );

		if(i <= fixed) {
			_header.fixed = true;
			//_header.visible = false;
		}
		
		if( _header.type == "number" && _field != "NO") {
			_header.format = "###,###,###.##" ;
			_header.summaryType='sum';
		}

		headers.push( _header );
	}
	return headers;
};

let readExcelPayroll1 = async(that, reportInfo) =>{
	let exceljs =  require("@/plugins/exceljs.js");
	if(!!exceljs) {
		exceljs = exceljs.default;
	}
    await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);

    let worksheet = exceljs.worksheet();
    let rowHeader = 7;
	let startRow = 9;
    let hiddenCols = [];

	let headerTitle = worksheet.getRow(rowHeader).values;
	let headerField = worksheet.getRow(startRow).values;

	let headers = [];
	let fixed = 3;
	let stringField = ["INDEX", "EMP_ID", "FULL_NAME", "SEX", "PERSONAL_ID", "DEPT_NM", "DIV_NM", "POS_TYPE", "ACCOUNT", "BIRTH_DT", "JOIN_DT"];
	let dateField = [];
	for(let i = 0; i < headerField.length; i++){
		let _field = headerField[i];
		let _title  = headerTitle[i];
		let _header = {};   
		let existedIdx = headers.findIndex( q => q["field"] == _field) ;

		if(_field == undefined || _field == "" || existedIdx >= 0) continue;
		if(typeof _title == "object") {
			if(_title.hasOwnProperty("richText")) {
				let _titleTmp = "";
				_title.richText.forEach( q => {
					_titleTmp+= q["text"] + " " ;
				} );
				_title = _titleTmp;
			}
		}

		_header = { title: _title ? _title+"" : _field,  field:  _field == "NO" ? "INDEX" : _field,  type: "", editable: false, hidden: hiddenCols.includes(_field), isAdditionColumn: true  };
		_header.type = stringField.includes(_field) ? 'text' : ( dateField.includes(_field) ? "date" : "number" );

		if(i <= fixed) {
			_header.fixed = true;
			//_header.visible = false;
		}
		
		if( _header.type == "number" && _field != "NO") {
			_header.format = "###,###,###.##" ;
			_header.summaryType='sum';
		}

		headers.push( _header );
	}
	return headers;
};

let readExcelPayroll2 = async(that, reportInfo) =>{
	let exceljs =  require("@/plugins/exceljs.js");
	if(!!exceljs) {
		exceljs = exceljs.default;
	}
    await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);

    let worksheet = exceljs.worksheet();
    let rowHeader = 8;
	let startRow = 9;
    let hiddenCols = [];

	let headerTitle = worksheet.getRow(rowHeader).values;
	let headerField = worksheet.getRow(startRow).values;

	let headers = [];
	let fixed = 3;
	let stringField = ["INDEX", "EMP_ID", "FULL_NAME", "SEX", "PERSONAL_ID", "DEPT_NM", "DIV_NM", "POS_TYPE", "ACCOUNT", "BIRTH_DT", "JOIN_DT"];
	let dateField = [];
	for(let i = 0; i < headerField.length; i++){
		let _field = headerField[i];
		let _title  = headerTitle[i];
		let _header = {};   
		let existedIdx = headers.findIndex( q => q["field"] == _field) ;

		if(_field == undefined || _field == "" || existedIdx >= 0) continue;
		if(typeof _title == "object") {
			if(_title.hasOwnProperty("richText")) {
				let _titleTmp = "";
				_title.richText.forEach( q => {
					_titleTmp+= q["text"] + " " ;
				} );
				_title = _titleTmp;
			}
		}

		_header = { title: _title ? _title+"" : _field,  field:  _field == "NO" ? "INDEX" : _field,  type: "", editable: false, hidden: hiddenCols.includes(_field), isAdditionColumn: true  };
		_header.type = stringField.includes(_field) ? 'text' : ( dateField.includes(_field) ? "date" : "number" );

		if(i <= fixed) {
			_header.fixed = true;
			//_header.visible = false;
		}
		
		if( _header.type == "number" && _field != "NO") {
			_header.format = "###,###,###.##" ;
			_header.summaryType='sum';
		}

		headers.push( _header );
	}
	return headers;
};

export default _1031052_sw;