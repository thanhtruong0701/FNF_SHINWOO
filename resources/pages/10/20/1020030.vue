<template>
  <v-container fluid class="px-0 pt-0">
    <v-row no-gutters>
      <v-col cols="12">
        <v-btn-toggle dense
                      mandatory
                      :color="currentTheme"
                      v-model="selectedTab">
          <v-btn value="tab1">{{ $t('short_term') }}</v-btn>
          <v-btn value="tab2">{{ $t('long_term') }}</v-btn>
        </v-btn-toggle>
      </v-col>
    </v-row>

    <v-row no-gutters>
      <v-col cols='12'>
        <v-card outlined tile v-resize="onResize" v-show="selectedTab == undefined || selectedTab == 'tab1'">
          <v-row align="center" class="px-2">
            <hr-basic-filter :records="rowNum" @onsearch="onSearch" @onsave="onSave" @ondelete="onDelete" @onadd="onSelectEmployee"></hr-basic-filter>
          </v-row>

          <v-row align="center" class="px-2">
            <v-col cols='12' lg='3' class='pr-1'>
              <v-select dense cache-items hide-details outlined item-value="CODE" item-text="NAME" :label="$t('absence_type')" :items="absList" v-model="selectedABS"></v-select>
            </v-col>
            <v-col cols='12' lg='3' class='pl-1 pr-1'>
              <v-row no-gutters>
                <v-col cols="12" lg="6" class="pr-1">
                  <date-picker :outlined="true" :label="$t('from')" @returnValue="selectedFromDate = $event"></date-picker>
                </v-col>
                <v-col cols="12" lg="6" class="pl-1">
                  <date-picker :outlined="true" :label="$t('to')" @returnValue="selectedToDate = $event"></date-picker>
                </v-col>
              </v-row>
            </v-col>
          </v-row>


          <v-row align="center" no-gutters>
            <v-col cols="12">
              <v-card outlined tile>
                <hr-grid ref='idGrid' :gridfilter='true'
                               :editable="true" :height="limitHeight"
                               :header="header1" @rownum="setRowNum"></hr-grid>
              </v-card>
            </v-col>
          </v-row>
        </v-card>



        <v-card outlined tile v-resize="onResize" v-show="selectedTab == 'tab2'">
          <v-row align="center" class="px-2">
            <hr-basic-filter :records="rowNum2" @onsearch="onSearch2" @onsave="onSave2" @ondelete="onDelete2" @onadd="onSelectEmployee"></hr-basic-filter>
          </v-row>

          <v-row align="center" class="px-2">
            <v-col cols='12' lg='3' class='pr-1'>
              <v-select dense cache-items hide-details outlined item-value="CODE" item-text="NAME" :label="$t('absence_type')" :items="absList" v-model="selectedABS2"></v-select>
            </v-col>
            <v-col cols='12' lg='3' class='pl-1 pr-1'>
              <v-row no-gutters>
                <v-col cols="12" lg="6" class="pr-1">
                  <date-picker :outlined="true" :label="$t('from')" @returnValue="selectedFromDate2 = $event"></date-picker>
                </v-col>
                <v-col cols="12" lg="6" class="pl-1">
                  <date-picker :outlined="true" :label="$t('to')" @returnValue="selectedToDate2 = $event"></date-picker>
                </v-col>
              </v-row>
            </v-col>
          </v-row>


          <v-row align="center" no-gutters>
            <v-col cols="12">
              <v-card outlined tile>
                <hr-grid ref='idGrid2' :gridfilter='true'
                               :editable="true" :height="limitHeight"
                               :header="header2" @rownum="setRowNum2"></hr-grid>
              </v-card>
            </v-col>
          </v-row>
        </v-card>


      </v-col>
    </v-row>

    <employee-dialog ref="employeeDialog" @closeEmployeeDialog="employeeDialog = false" @callBackData="onAdd"></employee-dialog>
    <common-code-dialog ref="commoncode" @returnData="callbackGridDialog" :multiSelectMode="false" :parentcode='parentCode' :clearable="true"></common-code-dialog>
  </v-container>
</template>






<script>
  import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import EmployeeDialog from '@/components/dialog/EmployeeDialog';
  import commonDialog from '@/components/dialog/CommonCodeDialog';
  import DatePicker from '@/components/control/DatePicker';
  import moment from "moment";

  export default {
    layout: 'default',
    middleware: 'user',

    components: {
      'hr-grid': HRBasicGrid,
      'hr-basic-filter': HRBasicFilter,
      'employee-dialog': EmployeeDialog,
      'common-code-dialog': commonDialog,
      'date-picker': DatePicker
    },

    data: () => ({
      selectedTab: 'tab1',
      employeeDialog: false,
      commonCodeDialog: false,
      orgList: [],
      wgList: [],
      shiftList: [],
      absGrid: [],
      absList: [],
      selectedABS: 'ALL',


      //TAB1----------------
      rowNum: 0,
      header1: [],
      selectedCompany: '',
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
    }),

    computed:
    {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 300 },

    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;

      this.createHeader();
    },



    methods: {

      async prepareCommonData() {
        this.orgList = await this._getOrgByUser(this.user.PK);
        this.wgList = await this._getWorkGroup(this.selectedCompany);
        this.shiftList = await this._getWorkShift(this.selectedCompany);

        this.absList = await this._getCommonCode('HR0003', this.user.TCO_COMPANY_PK);
        this.absGrid = [...this.absList];


        this.absList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
      },

      async createHeader() {

        await this.prepareCommonData();

        this.header1 = [
          { title: this.$t("tco_org_pk"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.orgList }, width: 200 },
          { title: this.$t("thr_wg_pk"), field: "THR_WG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.wgList }, width: 200 },
          { title: this.$t("emp_id"), field: "EMP_ID", editable: false, type: "" },
          { title: this.$t("full_name"), field: "FULL_NAME", editable: false, type: "", width: 200 },
          { title: this.$t("thr_ws_pk"), field: "THR_WS_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.shiftList }, width: 200 },
          { title: this.$t("ale"), field: "ALE", editable: false, type: "number" },
          { title: this.$t("absence_type"), field: "ABSENCE_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.absGrid }, width: 200 },
          { title: this.$t("absence_dt"), field: "ABSENCE_DT", editable: true, type: "date" },
          { title: this.$t("absence_time"), field: "ABSENCE_TIME", editable: true, type: "number" },
          { title: this.$t("company_pay_yn"), field: "COMPANY_PAY_YN", type: "boolean", editable: false },
          { title: this.$t("company_pay_rate"), field: "COMPANY_PAY_RATE", type: "", editable: false },
          { title: this.$t("insurance_pay_yn"), field: "INSURANCE_PAY_YN", type: "boolean", editable: false },
          { title: this.$t("insurance_pay_rate"), field: "INSURANCE_PAY_RATE", type: "", editable: false },
          { title: this.$t("company_allow"), field: "COMPANY_ALLOW", type: "boolean", editable: true },
          { title: this.$t("remark"), field: "REMARK", editable: true, type: "" },
        ];


        this.header2 = [
          { title: this.$t("tco_org_pk"), field: "TCO_ORG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.orgList }, width: 200 },
          { title: this.$t("thr_wg_pk"), field: "THR_WG_PK", editable: false, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.wgList }, width: 200 },
          { title: this.$t("emp_id"), field: "EMP_ID", editable: false, type: "" },
          { title: this.$t("full_name"), field: "FULL_NAME", editable: false, type: "", width: 200 },
          { title: this.$t("absence_type"), field: "ABSENCE_TYPE", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.absGrid }, width: 200 },
          { title: this.$t("start_dt"), field: "START_DT", editable: true, type: "date" },
          { title: this.$t("end_dt"), field: "END_DT", editable: true, type: "date" },
          { title: this.$t("note_return_health_card"), field: "NOTE_RETURN_HEALTH_CARD", type: "boolean", editable: true },
          { title: this.$t("date_2"), field: "DATE_2", editable: true, type: "date" },
        ];

      },




      onSelectEmployee() {
        this.$refs.employeeDialog.dialogIsShow = true
      },



      callbackGridDialog(data) {
        this.$refs.idGrid.changeValue(data === null || data === undefined ? '' : data.CODE, this.workingDataRow.column.dataField, this.workingDataRow.data.PK, true);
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
          }

          if (this.selectedTab === 'tab1')
            this.$refs.idGrid.onAdd(newRow);
          else
            this.$refs.idGrid2.onAdd(newRow);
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

      async onSearch(p_search) {

        let pa = p_search;
        pa.push(this.selectedABS);
        pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));


        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1020030_short_abs',
          para: pa
        }

        this.$refs.idGrid.onSearch(dso);
      },

      onDelete(p_search) {
        let pa = p_search;
        pa.push(this.selectedABS);
        pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1020030_short_abs',
          updpro: 'hr_upd_1020030_short_abs',
          para: pa,
          elname: [
            "_rowstatus", 'PK', 'THR_EMP_PK', 'THR_WG_PK', 'THR_WS_PK', 'EMP_ID', 'ABSENCE_TYPE', 'ABSENCE_DT', 'ABSENCE_TIME', 'COMPANY_ALLOW', 'REMARK'
          ],
        }

        this.$refs.idGrid.onDelete(dso);
      },

      async onSave(p_search) {
        let pa = p_search;
        pa.push(this.selectedABS);
        pa.push(this.selectedFromDate.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate.replace(/[^0-9]/g, ''));

        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1020030_short_abs',
          updpro: 'hr_upd_1020030_short_abs',
          para: pa,
          elname: [
            "_rowstatus", 'PK', 'THR_EMP_PK', 'THR_WG_PK', 'THR_WS_PK', 'EMP_ID', 'ABSENCE_TYPE', 'ABSENCE_DT', 'ABSENCE_TIME', 'COMPANY_ALLOW', 'REMARK'
          ],
          requirecol: [
            'EMP_ID', 'ABSENCE_TYPE', "ABSENCE_DT", "ABSENCE_TIME"
          ]
        }

        this.$refs.idGrid.onSave(dso);

      },

      setRowNum(value) {
        this.rowNum = value;
      },





      //tab2========================================================
      async onSearch2(p_search) {

        let pa = p_search;
        pa.push(this.selectedABS2);
        pa.push(this.selectedFromDate2.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate2.replace(/[^0-9]/g, ''));


        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1020030_long_abs',
          para: pa
        }

        this.$refs.idGrid2.onSearch(dso);
      },

      onDelete2(p_search) {
        let pa = p_search;
        pa.push(this.selectedABS2);
        pa.push(this.selectedFromDate2.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate2.replace(/[^0-9]/g, ''));

        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1020030_long_abs',
          updpro: 'hr_upd_1020030_long_abs',
          para: pa,
          elname: [
            "_rowstatus", 'PK', 'THR_EMP_PK', 'THR_WG_PK', 'EMP_ID', 'ABSENCE_TYPE', 'START_DT', 'END_DT', 'REMARK', 'NOT_RETURN_HEALTH_CARD', 'DATE_2'
          ],
        }

        this.$refs.idGrid2.onDelete(dso);
      },

      async onSave2(p_search) {
        let pa = p_search;
        pa.push(this.selectedABS2);
        pa.push(this.selectedFromDate2.replace(/[^0-9]/g, ''));
        pa.push(this.selectedToDate2.replace(/[^0-9]/g, ''));

        const dso = {
          type: 'grid',
          selpro: 'hr_sel_1020030_long_abs',
          updpro: 'hr_upd_1020030_long_abs',
          para: pa,
          elname: [
            "_rowstatus", 'PK', 'THR_EMP_PK', 'THR_WG_PK', 'EMP_ID', 'ABSENCE_TYPE', 'START_DT', 'END_DT', 'REMARK', 'NOT_RETURN_HEALTH_CARD', 'DATE_2'
          ],
          requirecol: [
            'ABSENCE_TYPE', 'START_DT' //, 'END_DT'
          ]
        }

        this.$refs.idGrid2.onSave(dso);

      },

      setRowNum2(value) {
        this.rowNum = value;
      },

    }


  }
</script>
