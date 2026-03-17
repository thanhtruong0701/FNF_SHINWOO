let _1011040 = {
    print: async (that, reportInfo, p_search)  => {
      if(reportInfo["CODE"] == "01") {
        await printResignList(that, reportInfo, p_search);
      }

      if(reportInfo["CODE"] == "02") {
        await printResignDecision(that, reportInfo, p_search);
      }
    }
};

let printResignList = async (that, reportInfo, p_search) =>{
  let p_param = [...p_search];
  p_param.push( that.selectedSearchBy );
  p_param.push( that.selectedMonth );
  p_param.push( that.selectedFromDate );
  p_param.push( that.selectedToDate );

  let excel = [];

  let reportHeader = {};
  var today = new Date();
  reportHeader = {
    USER_NAME: that.user.USER_NAME,
    REPORT_DT:String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()
  };

  excel = [
    {
      sheet: 1,
      insertRange: [
        { range: "A1:T3", data: reportHeader },//header
      ],
      insertRows: [
        {
          startRow: 5,
          proc: "HR_RPT_1010040_RESIGNED", params: [...p_param],
          dateColumns: [ "JOIN_DT", "LEFT_DT" ],
          stringColumns: ["ORG_NM", "GROUP_NM", "EMP_ID","FULL_NAME"],
        },
      ],
    },
  ];

  await exportFile(that, reportInfo, excel);
}

let printResignDecision = async(that, reportInfo, json) =>{
  let selectedEmp = that.$refs.idGrid.onSelectedData();//.map(q => q["PK"]);
  if(selectedEmp && !Array.isArray(selectedEmp) ) {
    selectedEmp = [selectedEmp];
  }
  
  if(!!!selectedEmp) return;

  selectedEmp = selectedEmp.map(q => q["PK"]);

  let p_param = [selectedEmp.join(',')];
  let doc = {
    KEY: "",
    proc: "HR_RPT_1011040_RESIGN_DECISION",
    params: [...p_param],
  }

  await exportFile(that, reportInfo, doc);
}


let exportFile = async(that, reportInfo, json) =>{
  that.isProcessing = true;
  let report_path = reportInfo.REPORT_PATH;
  let report_name = reportInfo.NAME+reportInfo.EXTENSION;

  let res = null;
  if(reportInfo.EXTENSION == ".xlsx") {
    res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(json)  } }  );
  } 
  if(reportInfo.EXTENSION == ".docx") {
    res = await that.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,doc: JSON.stringify(json), reporttype:"word"  } }  );
  }

  if (res && res.size > 0) {
    that._ExcelSaveAs(res, report_name);
  } else {
    that.showNotification("danger",that.$t("fail_to_export_report"),"",4000);
  }

  that.isProcessing = false;
}

export default _1011040;