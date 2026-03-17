<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <hr-basic-filter-biz 
      @onsearch="onSearch" @onsave="onSave" @onadd="onSelectEmployee" @ondelete="onDelete"
      :isProcess="isProcessing"
      @orgchanged="orgchanged" @bizchanged="bizchanged"
    ></hr-basic-filter-biz>
    
    <BaseGridView :headertype="1" ref='idGrid'
        :editable="true"  :height="limitHeight"
        :header="header1"
      ></BaseGridView>
    <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onAdd" :multiSelectMode="true"></employee-dialog>
    <!-- <common-code-dialog ref="commoncode"  @returnData="callbackGridDialog" :multiSelectMode="false" :parentcode='parentCode' :filterDatas='filterCommon' :clearable="true"></common-code-dialog> -->
  </v-container>  
</template> 






<script>
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter_biz.vue';
  import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';

  import commonDialog from '@/components/dialog/CommonCodeDialog';

  export default {
    layout: 'default',
    middleware: 'user',

    components: { 
      'hr-basic-filter-biz' :HRBasicFilter ,
      'employee-dialog':EmployeeDialog,
      'common-code-dialog' : commonDialog
    },

    data: () => ({
      selectedCompany: null,
      selectedBizPLace:[],


      employeeDialog: false,
      commonCodeDialog:false,
      relationList:[],//HR0024
      header1:[],
      //workingDataRow:'',
      //parentCode:'',
      //filterCommon:[],

      dso: {
        type: 'grid',
        selpro: 'hr_sel_1010050_grid_relation_biz',
        updpro: 'hr_upd_1010050_grid_relation_biz',
        elname:[
          "_rowstatus", 'PK', 'THR_EMP_PK', 'FULL_NAME', 'RELATION', 'BIRTH_DT', 'BIRTH_PLACE', 'ADDRESS', 'TELEPHONE', 'JOB', 'SALARY', 'DEPEND_FLAG', 'START_DT', 'END_DT',
          "PER_ID", "NATION_ID", "CITY_ID", "WARD_ID", "DISTRICT_ID", "TAX_NO_RELATIVE", "BIRTH_CER_NO", "BIRTH_CER_BOOK" 
        ],
        requirecol:[  'FULL_NAME', 'RELATION'  ]
      }

    }),

    computed:
    {
      user: function()
      {
          return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 260 },
     
    },

    created() {   },

    methods: {
      async orgchanged(org_pk, org) {
        if (this.selectedCompany != org["TCO_COMPANY_PK"]) {
            this.selectedCompany = org["TCO_COMPANY_PK"];
            await this.getDynamicData();
            await this.createHeader();
            this.$refs.idGrid.Clear();
        }
      },

      async bizchanged(biz) {
        this.selectedBizPLace = [...biz];
        try {
          await this.getDynamicData();
          await this.createHeader();
          this.$refs.idGrid.Clear();
        } catch {}
      },

      async getDynamicData(){
        let parentCodes = [
            "HR0024", "HR0009", "HR0203", "HR0204", "HR0205"
        ] ;
        let listCommonCode = await this._getHRCode2(parentCodes, this.selectedCompany, false, this.selectedBizPLace ? this.selectedBizPLace.join(',') : '');
        this.relationList = listCommonCode[0];
      },

      async createHeader(){
        this.header1 = [
                { title: ("organization"),  field: "ORGANIZATION",  type: "", width: 200},
                { title: ("emp_id"),  field: "EMP_ID",  type: ""},
                { title: ("emp_name"),  field: "EMP_NAME",  type: ""},
                { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 150, editable: true},
                { title: ("relation"),  field: "RELATION",  type: "list", editable: true, width: 150, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.relationList}},
                { title: ("birth_dt"),  field: "BIRTH_DT",  type: "date" , editable: true},
                { title: ("birth_place"),  field: "BIRTH_PLACE",  type: "", editable: true},
                { title: ("address"),  field: "ADDRESS",  type: "", editable: true},
                { title: ("telephone"),  field: "TELEPHONE",  type: "", editable: true},
                { title: ("job"),  field: "JOB",  type: "", editable: true},
                //{ title: ("salary"),  field: "SALARY",  type: "", editable: true},
                { title: ("depend_flag"),  field: "DEPEND_FLAG",  type: "boolean", editable: true},
                { title: ("start_dt"),  field: "START_DT",  type: "date" , editable: true},
                { title: ("end_dt"),  field: "END_DT",  type: "date" , editable: true},
                { title: ("per_id"),  field: "PER_ID",  type: "", editable: true},
                 { title: ("tax_no_relative"),  field: "TAX_NO_RELATIVE",  type: "", editable: true},
                // { title: ("birth_cer_no"),  field: "BIRTH_CER_NO",  type: "", editable: true},
                // { title: ("birth_cer_book"),  field: "BIRTH_CER_BOOK",  type: "", editable: true},
                // { title: ("nation_id"),  field: "NATION_ID",  type: "popup" , editable: true, width: 130},
                // { title: ("city_id"),  field: "CITY_ID",  type: "popup" , editable: true, width: 130},
                // { title: ("district_id"),  field: "DISTRICT_ID",  type: "popup" , editable: true, width: 130},
                // { title: ("ward_id"),  field: "WARD_ID",  type: "popup" , editable: true, width: 130},
              ];

      },

      


      onSelectEmployee(){
        this.$refs.employeeDialog.dialogIsShow = true
      },
      /*
      openGridDialog(data){

        this.workingDataRow = data;
        if(this.workingDataRow.column.dataField ==='NATION_ID')
        {

          this.parentCode = 'HR0009';
          this.filterCommon = null;
        }
        if(this.workingDataRow.column.dataField ==='CITY_ID')
        {

          this.parentCode = 'HR0203';
          this.filterCommon = null;
        }
        if(this.workingDataRow.column.dataField ==='DISTRICT_ID')
        {

          this.parentCode = 'HR0204';
          this.filterCommon = [{  col:"VAL5", val: this.workingDataRow.data.CITY_ID   }];
        }
        if(this.workingDataRow.column.dataField ==='WARD_ID')
        {

          this.parentCode = 'HR0205';
          this.filterCommon = [{  col:"VAL5", val: this.workingDataRow.data.DISTRICT_ID   }];
        }


        this.$refs.commoncode.dialogIsShow = true;

      },

      callbackGridDialog(data){
        this.$refs.idGrid.changeValue(data === null || data === undefined ? '' : data.CODE, this.workingDataRow.column.dataField, this.workingDataRow.data.PK, true);
      },
      */
      onAdd(datas){
        if(datas && !Array.isArray(datas))
        {
          const selectedData = datas;

          let newRow = {
              PK: 0,
              THR_EMP_PK: selectedData.PK,
              ORGANIZATION: selectedData.ORG_NM,
              EMP_ID: selectedData.EMP_ID,
              EMP_NAME: selectedData.FULL_NAME,
              _rowstatus: 'i'
            };

          this.$refs.idGrid.onAdd(newRow);
        }
        else
        {
          // xu ly array
          datas.forEach(x => {
            const selectedData = x;

            let newRow = {
              PK: 0,
              THR_EMP_PK: selectedData.PK,
              ORGANIZATION: selectedData.ORG_NM,
              EMP_ID: selectedData.EMP_ID,
              EMP_NAME: selectedData.FULL_NAME,
              _rowstatus: 'i'
            };

            this.$refs.idGrid.onAdd(newRow);
          });
        }
      },

      async onSearch(p_search) {
        this.dso.para = p_search;
        this.$refs.idGrid.onSearch(this.dso);
      },

      onDelete(p_search){
        this.dso.para = p_search;
        this.$refs.idGrid.onDelete(this.dso);
      },

      async onSave(p_search) {
        this.dso.para = p_search;
        this.$refs.idGrid.onSave(this.dso);
      },
    } 


  }
</script>
