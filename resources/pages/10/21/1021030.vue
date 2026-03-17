<template>
  <v-container fluid class="px-0 pt-0">
    <BaseTabs ref="tabs" >

        <BaseTab :name="$t('short_term')" :eager="false">
            <v-row align="center" class="px-2">
                <hr-basic-filter :records="rowNum" @onsearch="onSearch" @onsave="onSave" @ondelete="onDelete" @onadd="onSelectEmployee"
                    @orgchanged="orgchanged"
                ></hr-basic-filter>
            </v-row>
            
            <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="py-1 px-1">
                    <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('absence_type')" :lstData="absList" v-model="selectedABS" > </BaseSelect>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker default  v-model="selectedFromDate" outlined  :label="$t('from_dt')"  class="px-0"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker default v-model="selectedToDate" outlined  :label="$t('to_dt')"  class="px-0"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="6" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('set_data')" :lstData="setList" v-model="selectedSetColumn" > </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <table style="width:100%; height:100%" cellspacing="0" cellpadding="0">
                                <tr>
                                    <td>
                                        <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('set_value')" :lstData="absGrid" v-model="selectedSetValue" v-if="selectedSetColumn == 'ABSENCE_TYPE'"> </BaseSelect>
                                        <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('set_value')" :lstData="ynList" v-model="selectedSetValue" v-if="selectedSetColumn == 'COMPANY_ALLOW'"> </BaseSelect>
                                        <BaseDatePicker default v-model="selectedSetValue" outlined  :label="$t('set_value')"  class="px-0" v-if="selectedSetColumn == 'ABSENCE_DT'"></BaseDatePicker>
                                        <BaseInput :outlined="true"    :label="$t('set_value')" v-model="selectedSetValue" v-if="selectedSetColumn == 'ABSENCE_TIME'" number ></BaseInput>
                                        <BaseInput :outlined="true"    :label="$t('set_value')" v-model="selectedSetValue" v-if="selectedSetColumn == 'REMARK'" ></BaseInput>
                                    </td>
                                    <td style="width: 15px"><BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet" v-bind:disabled.sync="isProcessing" /></td>
                                </tr>
                            </table>
                            
                        </v-col>
                    </v-row>
                </v-col>
            </v-row>

            <BaseGridView ref='idGrid' :headertype="1"
                :editable="true" :height="limitHeight - 45 "
                :header="header1"  @row-updated="cellChanged"
              ></BaseGridView>

        </BaseTab>
        <BaseTab :name="$t('long_term')" :eager="false">
            <v-row align="center" class="px-2">
                <hr-basic-filter :records="rowNum2" @onsearch="onSearch2" @onsave="onSave2" @ondelete="onDelete2" @onadd="onSelectEmployee"
                    @orgchanged="orgchanged2"
                ></hr-basic-filter>
            </v-row>

            <v-row class="px-4 py-1" justify="center" align="center">
                <v-col cols="12" lg="3" class="py-1 px-1">

                    <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('absence_type')" :lstData="absList" v-model="selectedABS2" > </BaseSelect>
                </v-col>

                <v-col cols="12" lg="3" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker null  v-model="selectedFromDate2" outlined  :label="$t('from_dt')"  class="px-0"></BaseDatePicker>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseDatePicker null v-model="selectedToDate2" outlined  :label="$t('to_dt')"  class="px-0"></BaseDatePicker>
                        </v-col>
                    </v-row>
                </v-col>

                <v-col cols="12" lg="6" class="px-0 py-1">
                    <v-row no-gutters >
                        <v-col cols="12" lg="6" class="px-1 ">
                            <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('set_data')" :lstData="setList2" v-model="selectedSetColumn2" > </BaseSelect>
                        </v-col>
                        <v-col cols="12" lg="6" class="px-1 ">
                            <table style="width:100%; height:100%" cellspacing="0" cellpadding="0">
                                <tr>
                                    <td>
                                        <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('set_value')" :lstData="absGrid2" v-model="selectedSetValue2" v-if="selectedSetColumn2 == 'ABSENCE_TYPE'"> </BaseSelect>
                                        <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('set_value')" :lstData="ynList" v-model="selectedSetValue2" v-if="selectedSetColumn2 == 'NOTE_RETURN_HEALTH_CARD'"> </BaseSelect>
                                        <BaseDatePicker default v-model="selectedSetValue2" outlined  :label="$t('set_value')"  class="px-0" v-if="selectedSetColumn2 == 'START_DT'"></BaseDatePicker>
                                        <BaseDatePicker default v-model="selectedSetValue2" outlined  :label="$t('set_value')"  class="px-0" v-if="selectedSetColumn2 == 'END_DT'"></BaseDatePicker>
                                        <BaseDatePicker default v-model="selectedSetValue2" outlined  :label="$t('set_value')"  class="px-0" v-if="selectedSetColumn2 == 'DATE_2'"></BaseDatePicker>
                                    </td>
                                    <td style="width: 15px"><BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet2" v-bind:disabled.sync="isProcessing" /></td>
                                </tr>
                            </table>
                            
                        </v-col>
                    </v-row>
                </v-col>
            </v-row>

            <BaseGridView ref='idGrid2' :headertype="1"
                :editable="true" :height="limitHeight - 45 "
                :header="header2" @cell-changed="cellChanged2" @row-updated="cellChanged2"
            ></BaseGridView>


        </BaseTab>

    </BaseTabs>

    <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBack="onAdd"></employee-dialog>
  </v-container>
</template>






<script>
  import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import EmployeeDialog from '@/components/part/10/controls/hr_employee_dialog.vue';
  import DatePicker from '@/components/control/DatePicker';
  import moment from "moment";

  export default {
    layout: 'default',
    middleware: 'user',

    components: {
      'hr-grid': HRBasicGrid,
      'hr-basic-filter': HRBasicFilter,
      'employee-dialog': EmployeeDialog,
      'date-picker': DatePicker
    },

    data: () => ({
        selectedTab:'tab1',
      employeeDialog: false,
      setList:[],
      setList2:[],
      ynList: [],
      orgList: [],
      wgList: [],
      shiftList: [],
      absGrid: [],
      absList: [],

      wgList2: [],
      absGrid2: [],
      absList2: [],
      selectedABS: 'ALL',
      selectedABS2: 'ALL',
      
      selectedSetColumn: null, 
      selectedSetValue:null,

      selectedSetColumn2: null, 
      selectedSetValue2:null,


      //TAB1----------------
      rowNum: 0,
      header1: [],
      selectedCompany: null,
      selectedFromDate: '',
      selectedToDate: '',
      otherInfo: [],


      //TAB2-----------------
      rowNum2: 0,
      header2: [],
      selectedFromDate2: '',
      selectedToDate2: '',
      selectedABS2: 'ALL',

      workingDataRow: '',
      parentCode: '',

      dsoShort : {
          type: 'grid',
          selpro: 'hr_sel_1020030_short_abs',
          updpro: 'hr_upd_1020030_short_abs',
          elname: [
            "_rowstatus", 'PK', 'THR_EMP_PK', 'THR_WG_PK', 'THR_WS_PK', 'EMP_ID', 'ABSENCE_TYPE', 'ABSENCE_DT', 'ABSENCE_TIME', 'COMPANY_ALLOW', 'REMARK'
          ],
          requirecol: [
            'EMP_ID', 'ABSENCE_TYPE', "ABSENCE_DT", "ABSENCE_TIME"
          ]
        },

        dsoLong: {
          type: 'grid',
          selpro: 'hr_sel_1020030_long_abs',
          updpro: 'hr_upd_1020030_long_abs',
          elname: [
            "_rowstatus", 'PK', 'THR_EMP_PK', 'THR_WG_PK', 'EMP_ID', 'ABSENCE_TYPE', 'START_DT', 'END_DT', 'REMARK', 'NOT_RETURN_HEALTH_CARD', 'DATE_2'
          ],
          requirecol: [
            'ABSENCE_TYPE', 'START_DT', 'END_DT'
          ]
        }
    }),

    computed:
    {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 260  },

    },

    created() {
      this.prepareCommonData();
    },

    watch: {
        selectedSetColumn: function(value) {
            switch(value) {
                case 'ABSENCE_TYPE': this.selectedSetValue = '01'; break;
                case 'ABSENCE_DT': this.selectedSetValue = null; break;
                case 'ABSENCE_TIME': this.selectedSetValue = "8"; break;
                case 'COMPANY_ALLOW': this.selectedSetValue = 'Y'; break;
                case 'REMARK': this.selectedSetValue = ''; break;
            }
        },

        selectedSetColumn2: function(value) {
            switch(value) {
                case 'ABSENCE_TYPE': this.selectedSetValue2 = '04'; break;
                case 'DATE_2': this.selectedSetValue2 = null; break;
                case 'START_DT': this.selectedSetValue2 = null; break;
                case 'END_DT': this.selectedSetValue2 = null; break;
                case 'NOTE_RETURN_HEALTH_CARD': this.selectedSetValue2 = 'Y'; break;
            }
        },
    },

    methods: {

      async prepareCommonData() {
        this.orgList = await this._getOrgByUser(this.user.PK);

        this.setList = [
            {CODE: 'ABSENCE_TYPE' , NAME: this.$t('absence_type') },
            {CODE: 'ABSENCE_DT' , NAME: this.$t('absence_dt') },
            {CODE: 'ABSENCE_TIME' , NAME: this.$t('absence_time') },
            {CODE: 'COMPANY_ALLOW' , NAME: this.$t('company_allow') },
            {CODE: 'REMARK' , NAME: this.$t('remark') },
        ];

        this.setList2 = [
            {CODE: 'ABSENCE_TYPE' , NAME: this.$t('absence_type') },
            {CODE: 'START_DT' , NAME: this.$t('start_dt') },
            {CODE: 'END_DT' , NAME: this.$t('end_dt') },
            {CODE: 'NOTE_RETURN_HEALTH_CARD' , NAME: this.$t('note_return_health_card') },
            {CODE: 'DATE_2' , NAME: this.$t('date_2') },
        ];

        this.ynList = [  
           { CODE: 'Y', NAME: this.$t('yes') },
           { CODE: 'N', NAME: this.$t('no') },
        ];
      },

      async orgchanged(org_pk, org){
        if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
            this.selectedCompany = org["TCO_COMPANY_PK"];
            this.wgList = await this._getWorkGroup(this.selectedCompany);
            this.shiftList = await this._getWorkShift(this.selectedCompany);
            this.absList = await this._getCommonCode('HR0003', this.selectedCompany);
            this.absGrid = [...this.absList];
            this.absList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });

            this.header1 = [
                { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.orgList }, width: 200, fixed:true },
                { title: ("thr_wg_pk"), field: "THR_WG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.wgList }, width: 200 , fixed:true},
                { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", fixed:true },
                { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 200 },
                { title: ("thr_ws_pk"), field: "THR_WS_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.shiftList }, width: 200 },
                { title: ("ale"), field: "ALE", editable: false, type: "number" },
                { title: ("absence_type"), field: "ABSENCE_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.absGrid }, width: 200 },
                { title: ("absence_dt"), field: "ABSENCE_DT", editable: true, type: "date" },
                { title: ("absence_time"), field: "ABSENCE_TIME", editable: true, type: "number", format:"###,###,###.#" },
                { title: ("company_pay_yn"), field: "COMPANY_PAY_YN", type: "boolean", editable: true, width: 200 },
                { title: ("company_pay_rate"), field: "COMPANY_PAY_RATE", type: "", editable: false, width: 200 },
                { title: ("insurance_pay_yn"), field: "INSURANCE_PAY_YN", type: "boolean", editable: true , width: 200},
                { title: ("insurance_pay_rate"), field: "INSURANCE_PAY_RATE", type: "", editable: false, width: 200 },
                { title: ("company_allow"), field: "COMPANY_ALLOW", type: "boolean", editable: true, width: 200 },
                { title: ("remark"), field: "REMARK", editable: true, type: "", width: 200 },
            ];


            this.$refs.idGrid.Clear();
        }
      },

      async orgchanged2(org_pk, org){
        if( this.selectedCompany2 != org["TCO_COMPANY_PK"] ) {
            this.selectedCompany2 = org["TCO_COMPANY_PK"];
            this.wgList2 = await this._getWorkGroup(this.selectedCompany2);
            this.absList2 = await this._getCommonCode('HR0003', this.selectedCompany2);
            this.absGrid2 = [...this.absList2];
            this.absList2.unshift({ CODE: "ALL", NAME: this.$t("select_all") });

            this.header2 = [
                { title: ("tco_org_pk"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.orgList }, width: 200 },
                { title: ("thr_wg_pk"), field: "THR_WG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.wgList2 }, width: 200 },
                { title: ("emp_id"), field: "EMP_ID", editable: false, type: "" },
                { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 200 },
                { title: ("absence_type"), field: "ABSENCE_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.absGrid2 }, width: 200 },
                { title: ("start_dt"), field: "START_DT", editable: true, type: "date" },
                { title: ("end_dt"), field: "END_DT", editable: true, type: "date" },
                { title: ("note_return_health_card"), field: "NOTE_RETURN_HEALTH_CARD", type: "boolean", editable: true },
                { title: ("date_2"), field: "DATE_2", editable: true, type: "date" },
            ];

            this.$refs.idGrid2.Clear();
        }
      },

      onSelectEmployee() {
        this.$refs.employeeDialog.dialogIsShow = true
      },

      callbackGridDialog(data) {
        this.$refs.idGrid.changeValue(data === null || data === undefined ? '' : data.CODE, this.workingDataRow.column.dataField, this.workingDataRow.data.PK, true);
      },

      async cellChanged(args, rowData) {
        let data = { ...rowData };
        let col = args.datafield;
        let row = args.rowindex;
        if(col == "ABSENCE_DT" ) {
          let info = await this.getOtherInfoShort(data.THR_EMP_PK, data.ABSENCE_DT);
          if(info) {
            this.$refs.idGrid.onSet("THR_WS_PK", info.THR_WS_PK, true, row);
            this.$refs.idGrid.onSet("ABSENCE_TIME", info.ABSENCE_TIME, true, row);
          }
        }
      },

      async onAdd(datas) {
          
        if (datas && !Array.isArray(datas)) {
          const selectedData = datas;
          let abs_dt = moment().format("YYYYMMDD");
          let newRow = {
            PK: this._uniqueID(),
            THR_EMP_PK: selectedData.PK,
            TCO_ORG_PK: selectedData.TCO_ORG_PK,
            THR_WG_PK: selectedData.THR_WG_PK,
            EMP_ID: selectedData.EMP_ID,
            FULL_NAME: selectedData.FULL_NAME,
            ABSENCE_DT: abs_dt,
            _rowstatus: 'i'
          };

          let info = await this.getOtherInfoShort(newRow.THR_EMP_PK, abs_dt);
          if (info) {
            newRow.THR_WS_PK = info.THR_WS_PK;
            newRow.ABSENCE_TIME = info.ABSENCE_TIME;
          }
          if (this.$refs.tabs.getActiveTabIndex() == 0)
            this.$refs.idGrid.onAdd(newRow);
          else
            this.$refs.idGrid2.onAdd(newRow);
        } else {
          let newRows = [];
          const promises = datas.map( async(selectedData) => {
            let abs_dt = moment().format("YYYYMMDD");
            let newRow = {
              PK: this._uniqueID(),
              THR_EMP_PK: selectedData.PK,
              TCO_ORG_PK: selectedData.TCO_ORG_PK,
              THR_WG_PK: selectedData.THR_WG_PK,
              EMP_ID: selectedData.EMP_ID,
              FULL_NAME: selectedData.FULL_NAME,
              ABSENCE_DT: abs_dt,
              _rowstatus: 'i'
            };

            let info = await this.getOtherInfoShort(newRow.THR_EMP_PK, abs_dt);
            if (info) {
              newRow.THR_WS_PK = info.THR_WS_PK;
              newRow.ABSENCE_TIME = info.ABSENCE_TIME;
            }

            newRows.push(newRow);
          });

          await Promise.all(promises);

          if (this.$refs.tabs.getActiveTabIndex() == 0)
            this.$refs.idGrid.onAdds(newRows);
          else
            this.$refs.idGrid2.onAdds(newRows);

          
        }
      },
      

      async getOtherInfoShort(emp_pk, abs_dt) {

        const dso = {
          type: 'process',
          updpro: 'hr_sel_1020030_other_short',
          para: [emp_pk, abs_dt]
        }

        const result = await this._dsoCall(dso, 'process', false)
        if (result) {
          const rtn = result[0];
          return rtn;
        }

        return null;
      },

      onSet(){
        let setValue = this.selectedSetValue ;
        this.$refs.idGrid.onSet(this.selectedSetColumn, setValue);
      },

      async onSearch(p_search) {

        let pa = p_search;
        pa.push(this.selectedABS);
        pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

        this.dsoShort.para = pa;

        this.$refs.idGrid.onSearch(this.dsoShort);
      },

      onDelete(p_search) {
        let pa = p_search;
        pa.push(this.selectedABS);
        pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

        this.dsoShort.para = pa;
        this.$refs.idGrid.onDelete(this.dsoShort);
      },

      async onSave(p_search) {
        let pa = p_search;
        pa.push(this.selectedABS);
        pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

        this.dsoShort.para = pa;
        this.$refs.idGrid.onSave( this.dsoShort);

      },

      setRowNum(value) {
        this.rowNum = value;
      },





      //tab2========================================================

      onSet2(){
        let setValue = this.selectedSetValue2 ;
        this.$refs.idGrid2.onSet(this.selectedSetColumn2, setValue);
      },
      async onSearch2(p_search) {

        let pa = p_search;
        pa.push(this.selectedABS2);
        pa.push(this.selectedFromDate2.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate2.replace(/[^0-9]/g, ''));
        this.dsoLong.para = pa;

        this.$refs.idGrid2.onSearch(this.dsoLong);
      },

      onDelete2(p_search) {
        let pa = p_search;
        pa.push(this.selectedABS2);
        pa.push(this.selectedFromDate2.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate2.replace(/[^0-9]/g, ''));

        this.dsoLong.para = pa;

        this.$refs.idGrid2.onDelete(this.dsoLong);
      },

      async onSave2(p_search) {
        let pa = p_search;
        pa.push(this.selectedABS2);
        pa.push(this.selectedFromDate2.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate2.replace(/[^0-9]/g, ''));

        this.dsoLong.para = pa;

        this.$refs.idGrid2.onSave(this.dsoLong);

      },

      setRowNum2(value) {
        this.rowNum = value;
      },

      cellChanged2(args, rowData) {
        if((args.datafield == "START_DT" || args.datafield == "ABSENCE_TYPE") 
          && rowData.ABSENCE_TYPE == "04" 
        ) {
          let mStartDate = rowData.START_DT ? moment(String(rowData.START_DT), "YYYYMMDD") : null; 
          let mEndDateTmp = mStartDate ? moment(mStartDate).add(6, "M") : null;

          if( mEndDateTmp != null) {
            this.$refs.idGrid2.onSet("END_DT", moment(mEndDateTmp).format("YYYYMMDD") , true, args.rowindex)
          }
        }
      },

    }


  }
</script>
