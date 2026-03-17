let _1031120 = {
    getHeader: async (that, reportInfo, rowHeader, startRow) => {
        let exceljs =  require("@/plugins/exceljs.js");
        if(!!exceljs) {
            exceljs = exceljs.default;
        }
        await exceljs.createWorkbook(that, reportInfo.REPORT_PATH);
        let reportHeader={ };
        let idxAllowFull = 11;
        let idxAllowCalc = 48;
        let idxUnfixAll  = 56;
        let hiddenCols = [];

        
        if (reportInfo.CODE == '01') {


            for(let i = 1; i <= 8; i++) {
                let allowIdx = that.allowanceList.findIndex( x =>  Number(x.CODE.replace("A","")) == i);
                if(allowIdx >= 0) {
                    let allow = that.allowanceList[allowIdx];
        
                    if( allow.USE_YN === "Y" ) {
                        reportHeader["ALLOW"+ Number(allow.CODE.replace("A","")) + "_NM" ] = allow.NAME;
                    } else {
                        hiddenCols.push( idxAllowFull + i); 
                        hiddenCols.push( idxAllowCalc + i); 
                    }
                }
            }
        
            for(let i = 1; i <= 8; i++) {
                let allowIdx = that.unfixAllowanceList.findIndex( x =>  Number(x.CODE) == i);
                if(allowIdx >= 0) {
                    let allow = that.unfixAllowanceList[allowIdx];
        
                    if( allow.USE_YN === "Y" ) {
                        reportHeader["ALLOW_K"+ Number(allow.CODE)+"_NM"  ] = allow.NAME;
                    } else {
                        hiddenCols.push( idxUnfixAll + i); 
                    }
                } else {
                    hiddenCols.push( idxUnfixAll + i); 
                }
            }

            exceljs.insertRange(that, "A5:CN7", reportHeader);
        }

        let worksheet = exceljs.worksheet();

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

            _header = { title: _title ? _title+"" : _field,  field:  _field == "NO" ? "INDEX" : _field,  type: "", editable: false, hidden: hiddenCols.includes(_field)  };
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
    },

}

export default _1031120;