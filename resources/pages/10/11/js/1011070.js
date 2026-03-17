let companyList = [];
let company = null;

let _1011070 = {
		reportList:async (that) =>{
			companyList = await that._getCompany();
			company = companyList.find(x => x["PK"] === that.selectedCompany );

			let reportDefaults = await that._getReportList('1011070','', that.selectedCompany);

			if ((company["PARTNER_ID"]?.toLowerCase())  == "sw") {
				reportDefaults = [...reportDefaults, ..._1011070_sw.reportList()];
			}
			return reportDefaults;
		},
    print: async (that, reportInfo, selecteds)  => {
        let selectedEmps = selecteds ? selecteds.join(',') : '';
        let p_param = [selectedEmps];
        let excel = [];
        let doc = {};
        let hiddenCols = [];
        let report_no = reportInfo["CODE"];
        let report_path = reportInfo.REPORT_PATH;
        let report_extension = reportInfo.EXTENSION;
        let report_name = `${reportInfo.NAME}.${reportInfo.EXTENSION}`;

				if(reportInfo.hasOwnProperty("company_yn") && reportInfo["company_yn"] == "Y") {
					if ((company["PARTNER_ID"]?.toLowerCase())  == "sw") {
						await _1011070_sw.print(that, reportInfo, selecteds);
					}
					return;
				}

        switch(report_no) {
            case "01": { 
                excel = [
                {
                //     sheet: 1,
                // insertRange: [{ range: "A1:I48", proc: "HR_RPT_1011070_EMP_RPT_HOL" ,params: [that.selectedCompany,that.selectedOrg]}],
                insertRange2: [
                    { range: "A1:I48", proc: "hr_sel_1011070_grid_manage2" ,params: p_param, dateColumns: ["JOIN_DT", "LEFT_DT","BIRTH_DT","BEGIN_CONTRACT","END_CONTRACT"]},//header
                ], 
                    hideColumns: hiddenCols
                },
                ];
                break;
            }
            case '02':{
                doc = {
                    KEY: "THR_EMP_PK",
                    proc: "hr_rpt_1011070_emp_record",
                    params: p_param,
                    details: {
                        EXP: { proc: "HR_RPT_1011070_EMP_RECORD_EXP", params:p_param, },
                        FAMILY: { proc: "hr_rpt_1011070_emp_record_family", params:p_param, },
                    }
                };
                break;
            }
            case '03':{
              doc = {
                  KEY: "THR_EMP_PK",
                  proc: "HR_RPT_1011070_EMP_COMMITMENT",
                  params: p_param,
              };
              break;
          }
            default: report_path = ""; break;
            
        }

        that.isProcessing = true;

        if(!report_path) {
            that.showNotification( "danger", that.$t("please_select_report"), "", 4000 );
            return;
          }
  
          that.isProcessing = true;
  
          let res = null;
          if(report_extension === ".xlsx") {
            res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
          } else {
            res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,doc: JSON.stringify(doc), reporttype:"word"  } }  );
          }

          if(res && res.size > 0){
            that._ExcelSaveAs(res, report_name); 
          } else {
            that.showNotification( "danger", that.$t("fail_to_export_report"), "", 4000 );
          }
  
          that.isProcessing = false;

        that.isProcessing = false;
    }
};

let _1011070_sw = {
	reportList: () => {
		return [
			{ CODE: '10', NAME: '10 - Resume', REPORT_PATH: 'report/10/11/sw/1011070_resume_sw.xlsx', company_yn: "Y"}, 
		];
	},

	print: async (that, reportInfo, selecteds) => {
		if(reportInfo.CODE == '10') {
			await _1011070_sw.printResume(that, reportInfo, selecteds);
		}
	},

	printResume: async (that, reportInfo, selecteds) => {
		try {
			let selectedEmps = selecteds ? selecteds.join(',') : '';

			let exceljs =  require("@/plugins/exceljs.js");
			if(!!exceljs) {
					exceljs = exceljs.default;
			}
			exceljs.setColumnType("image", ["COMP_IMAGE"]);

			await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
			let worksheet = exceljs.worksheet();

			const dso = {
					type: 'grid',
					selpro: 'HR_RPT_1011070_EMP_FORM_SW',
					para: [selectedEmps]
			};

			const dsoFamily = {
					type: 'grid',
					selpro: 'HR_RPT_1011070_EMP_FAMILY',
					para: [selectedEmps]
			};

			let datas = await that._dsoCall(dso, 'select', false);
			let dataFamilys =await that._dsoCall(dsoFamily, 'select', false); 

			let rowCount = 37;
			exceljs.insertRange2(that, `A1:H${rowCount}`, datas, false, true, true);


			for(let i = 0; i< datas.length; i++) {
					let emp = datas[i];
					//========================================================================
					//for family 
					let rowFamily = 22; 
					let maxFamily = 7;

					let families = dataFamilys.filter(q => q.THR_EMP_PK == emp.THR_EMP_PK );

					let insertRelation = (data, rowIndex) =>{
							exceljs.getCellByAddress(that, `A${rowIndex}`).value = data.RELATION;
							exceljs.getCellByAddress(that, `B${rowIndex}`).value = data.FULL_NAME;
							exceljs.getCellByAddress(that, `E${rowIndex}`).value = data.BIRTH_DT;
							exceljs.getCellByAddress(that, `F${rowIndex}`).value = data.JOB;
							exceljs.getCellByAddress(that, `G${rowIndex}`).value = data.ADDRESS;
					};

					if(families && families.length > 0) {
						families = families.slice(0, maxFamily);
						for(let j = 0; j < families.length; j++) {
								insertRelation(families[j], rowFamily + j + rowCount*i);
						}
					}

					//========================================================================

					//========================================================================

			}


			await exceljs.dowloadWorkbook(that, reportInfo.NAME + ".xlsx");
		}catch(e){ console.log(e.message)}
		finally{
				that.isProcessing = false;
		}
	},

};

export default _1011070;
