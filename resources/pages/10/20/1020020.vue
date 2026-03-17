<template>
    <v-container fluid class="px-0 pt-0 font-weight-bold">


        <v-row no-gutters class="pt-2">
            <v-col cols='12'>
                <v-card outlined tile v-resize="onResize" v-show="selectedTab == undefined || selectedTab == 'tab1'">
                    <v-row align="center" class="px-2 pt-2" no-gutters>

                        <v-col cols="12" lg="3" class='px-1'>
                            <v-select dense cache-items hide-details outlined
                                      item-value="PK"
                                      item-text="TEXT"
                                      :label="$t('org_nm')"
                                      :items="orgList"
                                      :disabled="isInProcessing"
                                      v-model="selectedOrg">
                            </v-select>
                        </v-col>

                        <v-col cols="12" lg="2" class='px-1'>
                            <v-select dense cache-items hide-details outlined
                                      item-value="PK"
                                      item-text="TEXT"
                                      :label="$t('workgroup')"
                                      :items="wgList"
                                      :disabled="isInProcessing"
                                      v-model="selectedWg">
                            </v-select>
                        </v-col>

                        <v-col cols="12" lg="2" class='px-1'>
                            <v-select dense cache-items hide-details outlined
                                      item-value="CODE"
                                      item-text="NAME"
                                      :label="$t('nation')"
                                      :items="nationList"
                                      v-model="selectedNation">
                            </v-select>
                        </v-col>

                        <v-col cols="12" lg="2" class='px-1'>
                            <v-select dense cache-items hide-details outlined
                                      item-value="CODE"
                                      item-text="NAME"
                                      :label="$t('status')"
                                      :items="statusList"
                                      v-model="selectedStatus">
                            </v-select>
                        </v-col>

                        <v-col lg="3" cols="12" class="text-right pr-1 pt-0">
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn small raised color="green" @click="onSearch()" class="white--text">
                                        <v-icon>mdi-magnify</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t("search") }}</span>
                            </v-tooltip>

                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn small raised color="blue" @click="onSave()" class="white--text">
                                        <v-icon>mdi-content-save</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t("save") }}</span>
                            </v-tooltip>

                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn small raised color="red" @click="onDelete()" class="white--text">
                                        <v-icon>mdi-trash-can</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t("delete") }}</span>
                            </v-tooltip>
                            <v-tooltip bottom>
                                <template v-slot:activator="{ on }">
                                    <v-btn small raised color="green" @click="onReport()" class="white--text">
                                        <v-icon>mdi-file-excel</v-icon>
                                    </v-btn>
                                </template>
                                <span>{{ $t("excel") }}</span>
                            </v-tooltip>
                        </v-col>

                    </v-row>

                    <v-row align="center" class="px-2 pt-2" no-gutters>
                        <v-col cols="12" lg="1" class='px-1'>
                            <v-select dense cache-items hide-details outlined
                                      item-value="CODE"
                                      item-text="NAME"
                                      :label="$t('type')"
                                      :items="typeList"
                                      v-model="selectedType">
                            </v-select>
                        </v-col>

                        <v-col cols="12" lg="2" class='px-1'>
                            <date-picker :label="$t('date')"
                                         :inputValue="selectedDate" :outlined="true"
                                         @returnValue="selectedDate = $event"
                                         :defaultType="'today'"
                                         :isDisabled="isDisplay1">
                            </date-picker>
                        </v-col>

                        <v-col cols="12" lg="2" class='px-1'>
                            <date-picker :label="$t('from_date')"
                                         :inputValue="selectedFromDate" :outlined="true"
                                         @returnValue="selectedFromDate = $event"
                                         :defaultType="'today'"
                                         :isDisabled="isDisplay2">
                            </date-picker>
                        </v-col>

                        <v-col cols="12" lg="2" class='px-1'>
                            <date-picker :label="$t('to_date')"
                                         :inputValue="selectedToDate" :outlined="true"
                                         @returnValue="selectedToDate = $event"
                                         :defaultType="'today'"
                                         :isDisabled="isDisplay2">
                            </date-picker>
                        </v-col>

                        <v-col cols="12" lg="2" class='px-1'>
                            <v-select dense cache-items hide-details outlined
                                      item-value="PK"
                                      item-text="TEXT"
                                      :label="$t('work_shift')"
                                      :items="wsList"
                                      v-model="selectedWs">
                            </v-select>
                        </v-col>
                        <v-col cols="12" lg="1" class='px-1'>

                        </v-col>
                        <v-col cols="12" lg="2" class='px-1'>
                            <v-select dense cache-items hide-details outlined
                                      item-value="CODE" item-text="NAME" :label="$t('report_list')"
                                      :items="report1" v-model="selectedReport">
                            </v-select>

                        </v-col>

                    </v-row>

                    <v-row align="center" class="pl-2" no-gutters>
                        <!--
                    <v-col cols="12" lg="2" class='px-1'>
                      <v-select dense cache-items hide-details outlined
                                item-value="CODE"
                                item-text="NAME"
                                :label="$t('set')"
                                :items="setList"
                                v-model="selectedSet">
                      </v-select>
                    </v-col>

                    <v-col cols="12" lg="1" class='px-1'>
                      <v-text-field clearable dense hide-details outlined
                                    :label="$t(this.selectedSet=='1'?'HH':this.selectedSet==2?'HH':'TIME')"
                                    v-model="setHH">
                      </v-text-field>
                    </v-col>

                    <v-col cols="12" lg="1" class='px-1'>
                      <v-text-field clearable dense hide-details outlined
                                    :label="$t('mm')"
                                    v-model="setMM" v-if="this.selectedSet==2||this.selectedSet==1">
                      </v-text-field>
                    </v-col>

                    <v-col cols="12" lg="1" class='px-1'>
                      <v-text-field clearable dense hide-details outlined
                                    :label="$t('mm')"
                                    v-model="setMM2" v-if="this.selectedSet==2||this.selectedSet==1">
                      </v-text-field>
                    </v-col>
                    -->

                        <v-col cols="12" lg="4" class='px-1'>
                            <v-row>
                                <!--
                             <v-col cols="12" lg="1" class='px-1'>
                               <v-tooltip top>
                                 <template v-slot:activator="{ on, attrs }">
                                   <v-btn icon tile color="#375875" large v-bind="attrs" v-on="on" @click=''>
                                     <v-icon large>mdi-arrow-down-box</v-icon>
                                   </v-btn>
                                 </template>
                                 <span>{{$t('set')}}</span>
                               </v-tooltip>
                             </v-col>
                            -->
                                <v-col cols="12" lg="12" class="text--left">
                                    <v-text-field clearable dense hide-details outlined
                                                  :label="$t('name_id')"
                                                  v-model="searchText"
                                                  @keypress.enter="">

                                    </v-text-field>
                                </v-col>
                            </v-row>
                        </v-col>

                        <v-col cols="12" lg="5" class='px-1'>
                        </v-col>

                        <v-col cols="12" lg="3" class='text--right'>
                            <v-row no-gutters>
                                <v-col cols="12" lg="4" class=''></v-col>

                                <v-col cols="12" lg="2" class='pb-2'>
                                    <v-tooltip top>
                                        <template v-slot:activator="{ on, attrs }">
                                            <div v-bind="attrs" v-on="on">
                                                <v-switch v-model="showDate" inset hide-details></v-switch>
                                            </div>

                                        </template>
                                        <span>{{$t('show_date')}}</span>
                                    </v-tooltip>
                                </v-col>

                                <v-col cols="12" lg="2" class='pb-2'>
                                    <v-tooltip top>
                                        <template v-slot:activator="{ on, attrs }">
                                            <div v-bind="attrs" v-on="on">
                                                <v-switch v-model="showAbsence" inset hide-details></v-switch>
                                            </div>

                                        </template>
                                        <span>{{$t('show_absence')}}</span>
                                    </v-tooltip>
                                </v-col>

                                <v-col cols="12" lg="2" class='pb-2'>
                                    <v-tooltip top>
                                        <template v-slot:activator="{ on, attrs }">
                                            <div v-bind="attrs" v-on="on">
                                                <!--<v-icon>mdi-file</v-icon>-->
                                                <v-switch v-model="showTemp" inset hide-details>
                                                </v-switch>

                                            </div>

                                        </template>
                                        <span>{{$t('show_temp')}}</span>
                                    </v-tooltip>
                                </v-col>

                                <v-col cols="12" lg="2" class='pb-2'>
                                    <v-tooltip top>
                                        <template v-slot:activator="{ on, attrs }">
                                            <div v-bind="attrs" v-on="on">
                                                <v-switch v-model="showRate" inset hide-details></v-switch>
                                            </div>

                                        </template>
                                        <span>{{$t('show_rate')}}</span>
                                    </v-tooltip>
                                </v-col>


                            </v-row>
                        </v-col>

                    </v-row>

                </v-card>
                <v-row align="center">
                    <v-col cols="12">
                        <BaseGridView ref='idGrid' :headertype="1"
                            :height="limitHeight"
                            :header="headerATT"
                            :editable="true"
                            :status2="lstStatus2"
                            :selectionMode="'multiplecells'"
                            @row-updated="cellChanged"
                            @cellDblClick="onShowInfo"
                        >
                        </BaseGridView>
                    </v-col>
                </v-row>
                <v-card>
                </v-card>
            </v-col>
        </v-row>

        <common-code-dialog ref="commoncode" @returnData="callbackGridDialog" :multiSelectMode="false" :parentcode='parentCode' :clearable="true"></common-code-dialog>
        <emp-time-dialog ref="emptime" :params="params"></emp-time-dialog>
    </v-container>
</template>

<script>
  import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import EmployeeDialog from '@/components/dialog/EmployeeDialog';
  import commonDialog from '@/components/dialog/CommonCodeDialog';
  import DatePicker from '@/components/control/DatePicker';
    import moment from "moment";
    import emptime from '@/components/dialog/EmployeeTimeDialog.vue';


  export default {
    layout: 'default',
    middleware: 'user',

    components: {
      'hr-grid': HRBasicGrid,
      'hr-basic-filter': HRBasicFilter,
      'employee-dialog': EmployeeDialog,
      'common-code-dialog': commonDialog,
        'date-picker': DatePicker,
        'emp-time-dialog': emptime,

    },

    data: () => ({
      active1: false,
      selectedTab: 'tab1',
      employeeDialog: false,
      commonCodeDialog: false,
      orgList: [],
      wgList: [],
      shiftList: [],
      absGrid: [],
      absList: [],
      selectedABS: 'ALL',
      searchText: '',
      setHH: '',
      setMM: '',
      setMM2: '',
      headerATT: [],
      selectedSet: '',

      setList: [],
      wsList: [],
      lstStatus2: {},

      selectedType: 'ALL',
      typeList: [],
      statusList: [],
      nationList: [],
      isDisplay1: false,
      isDisplay2: true,
      isDisplay3: false,
      isDisplay4: false,
      isDisplay5: false,

      selectedStatus: '',
      selectedNation: '',
      selectedWg: '',
      selectedWs: '',
      selectedOrg: '',

      selectedDate: '',

      isInProcessing: false,
      showTemp: false,
      showDate: false,
      showAbsence: false,
      showRate: false,

      tempColumns: [],
      dateColumns: [],
      absenceColumns: [],
      rateColumns: [],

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
      params: [],
      report1: [],
      selectedReport: '',

    }),

    computed:
    {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 320 },

    },

    created() {
      this.selectedCompany = this.user.TCO_COMPANY_PK;
      this.createHeader();
    },
    watch: {
      showTemp(value) {
        this.$refs.idGrid.setColumnsHidden(this.tempColumns, !value);
      },
      showDate(value) {
        this.$refs.idGrid.setColumnsHidden(this.dateColumns, !value);
      },
      showAbsence(value) {
        this.$refs.idGrid.setColumnsHidden(this.absenceColumns, !value);
      },
      showRate(value) {
        this.$refs.idGrid.setColumnsHidden(this.rateColumns, !value);
      },
      selectedType(value) {
        //console.log(value)
        if (value) {
          if (this.selectedType == '2') {
            this.isDisplay2 = false;
            this.isDisplay1 = true;
          }
          else {
            this.isDisplay2 = true;
            this.isDisplay1 = false;
          }
        }
      },
    },



    methods: {

      async prepareCommonData() {
        this.orgList = await this._getOrgByUser(this.user.PK);

        this.wgList = await this._getWorkGroup(this.selectedCompany);
        this.wsList = await this._getWorkShift(this.selectedCompany);

        this.nationList = await this._getCommonCode('HR0009', this.user.TCO_COMPANY_PK);
        this.statusList = await this._getCommonCode('HR0022', this.user.TCO_COMPANY_PK);
        this.absList = await this._getCommonCode('HR0003', this.user.TCO_COMPANY_PK);
        this.report1 = await this._getReportList('1020020', 'ATTENDENCE & ABSENCE', this.user.TCO_COMPANY_PK);

        this.typeList = [
          { CODE: 1, NAME: this.$t("date") },
          { CODE: 2, NAME: this.$t("period") },
        ];
        this.setList = [
          { CODE: 1, NAME: this.$t("random_in_time") },
          { CODE: 2, NAME: this.$t("random_out_time") },
          { CODE: 3, NAME: this.$t("wt") },
          { CODE: 4, NAME: this.$t("ot") },
          { CODE: 5, NAME: this.$t("nt") },
          { CODE: 6, NAME: this.$t("nt2") },
          { CODE: 7, NAME: this.$t("nt3") },
        ];
        this.lstStatus2 = 
        {
          "ABSENCE_TYPE_1": 2,
          "ABSENCE_TYPE_2": 2,
          "H1":2,
          "H2":2,
          "IN_TIME": 1, 
          "OUT_TIME": 1,
          "WT":1,
          "WORK_TIME_RATE":1,
          "OT": 1,
          "OT_RATE": 1,
          "NT": 1,
          "NT_RATE": 1,
          "NOT1": 1,
          "NOT1_RATE":1,
          "NOT2": 1,
          "NOT2_RATE":1,
          "HT": 1,
          "NOTE_ATT": 1,
          "MOD_CASE": 1,
          "CONFIRM":1
          }
        ;

        this.nationList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
        this.wgList.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
        this.wsList.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
        this.statusList.push({ CODE: "ALL", NAME: this.$t("select_all") });
        this.setList.unshift({ CODE: "ALL", NAME: this.$t("choose...") });

        this.selectedOrg = this.orgList[0].PK;
        this.selectedWg = this.wgList[0].PK;
        this.selectedWs = this.wsList[0].PK;
        this.selectedNation = this.nationList[0].CODE;
        this.selectedStatus = this.statusList[0].CODE;
        this.selectedType = this.typeList[0].CODE;
        this.selectedSet = this.setList[0].CODE;
        this.selectedReport = this.report1[0].CODE;
      },

      async createHeader() {

        await this.prepareCommonData();

        this.tempColumns = ["TEMP_IN1", "TEMP_OUT1", "TEMP_IN2", "TEMP_OUT2", "TEMP_WT", "TEMP_OT", "TEMP_NT", "TEMP_NT2", "TEMP_NT3","TEMP_HT"];
        this.dateColumns = ["N1", "DATE_IN", "N2", "DATE_OUT"];
        this.absenceColumns = ["ABSENCE_TYPE_1", "H1", "ABSENCE_TYPE_2", "H2"];
        this.rateColumns = ["WORK_TIME_RATE", "OT_RATE", "NT_RATE", "NOT1_RATE", "NOT2_RATE"];

        this.headerATT = [
          { title: ("org_nm"), field: "ORG_NM", editable: false, type: "", width: 150, fixed: true },
          { title: ("wg_nm"), field: "WG_NM", editable: false, type: "", width: 150, fixed: true },
          { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", width: 100, fixed: true },
          { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 150 },
          { title: ("thr_ws_pk"), field: "THR_WS_PK", editable: true, type: "list", datasource: { KEY: 'PK', VALUE: 'TEXT', data: this.wsList }, width: 50 },
          { title: ("work_dt"), field: "WORK_DT", editable: false, type: "date" },

          { title: ("n1"), field: "N1", editable: false, type: "boolean", width: 50, visible:false },
          { title: ("date_in"), field: "DATE_IN", editable: false, type: "date", width: 100, visible:false },
          { title: ("in_time"), field: "IN_TIME", editable: true, type: "time", width: 100 },
          { title: ("n2"), field: "N2", editable: false, type: "boolean", width: 50, visible:false },
          { title: ("date_out"), field: "DATE_OUT", editable: false, type: "date", width: 100, visible:false },
          { title: ("out_time"), field: "OUT_TIME", editable: true, type: "time", width: 100 },

          { title: ("absence_type_1"), field: "ABSENCE_TYPE_1", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.absList }, width: 150, visible:false },
          { title: ("h1"), field: "H1", editable: true, type: "number", width: 50, visible:false },
          //{ title: ("absence_type_2"), field: "ABSENCE_TYPE_2", editable: true, type: "list", datasource: { KEY: 'CODE', VALUE: 'NAME', data: this.absList }, width: 150, visible:false },
          //{ title: ("h2"), field: "H2", editable: true, type: "number", width: 50, visible:false },

          { title: ("ale"), field: "ALE", editable: false, type: "", width: 50 },
          { title: ("temp_in1"), field: "TEMP_IN1", editable: false, type: "time", width: 100, visible:false },
          { title: ("temp_out1"), field: "TEMP_OUT1", editable: false, type: "time", width: 100, visible:false },
          { title: ("temp_in2"), field: "TEMP_IN2", editable: false, type: "time", width: 100, visible:false },
          { title: ("temp_out2"), field: "TEMP_OUT2", editable: false, type: "time", width: 100, visible:false },
          { title: ("temp_wt"), field: "TEMP_WT", editable: true, type: "number", width: 100, visible:false },
          { title: ("temp_ot"), field: "TEMP_OT", editable: true, type: "number", width: 100, visible:false },
          { title: ("temp_nt"), field: "TEMP_NT", editable: true, type: "number", width: 100, visible:false },
          { title: ("temp_nt2"), field: "TEMP_NT2", editable: true, type: "number", width: 100, visible:false },
          { title: ("temp_nt3"), field: "TEMP_NT3", editable: true, type: "number", width: 100, visible:false },
          //{ title: ("temp_ht"), field: "TEMP_HT", editable: true, type: "number", width: 100, visible:false },


          { title: ("wt"), field: "WT", editable: true, type: "number", width: 50, cellclassname: this.cellClassName },
          { title: ("work_time_rate"), field: "WORK_TIME_RATE", editable: true, type: "number", width: 150, visible:false },
          { title: ("ot"), field: "OT", editable: true, type: "number", width: 50 },
          { title: ("ot_rate"), field: "OT_RATE", editable: true, type: "number", width: 100, visible:false },
          { title: ("nt"), field: "NT", editable: true, type: "number", width: 50 },
          { title: ("nt_rate"), field: "NT_RATE", editable: true, type: "number", width: 100, visible:false },
          { title: ("nt2"), field: "NOT1", editable: true, type: "number", width: 50 },
          { title: ("nt2_rate"), field: "NOT1_RATE", editable: true, type: "number", width: 100, visible:false },
          { title: ("nt3"), field: "NOT2", editable: true, type: "number", width: 50 },
          { title: ("nt3_rate"), field: "NOT2_RATE", editable: true, type: "number", width: 100, visible:false },
          //{ title: ("ht"), field: "HT", editable: false, type: "number", width: 50 },

          { title: ("note"), field: "NOTE_ATT", editable: true, type: "", width: 150 },
          { title: ("mod_case"), field: "MOD_CASE", editable: false, type: "", width: 100 },
          { title: ("confirm"), field: "CONFIRM", editable: false, type: "", width: 100 },


        ];

      },

      

      callbackGridDialog(data) {
        // this.$refs.idGrid.changeValue(data === null || data === undefined ? '' : data.CODE, this.workingDataRow.column.dataField, this.workingDataRow.data.PK, true);
      },
        async onSearch() {
            let pa = [this.selectedOrg, this.selectedWg, this.selectedNation, this.selectedStatus,
            this.selectedType, this.selectedDate, this.selectedFromDate, this.selectedToDate, this.selectedWs, this.searchText, this.user.TCO_COMPANY_PK];
            const dso = {
            type: 'grid',
            selpro: 'hr_sel_1020020_att_abs',
            para: pa
            }

            this.$refs.idGrid.onSearch(dso, true);
        },

        onDelete() {
            let pa = [this.selectedOrg, this.selectedWg, this.selectedNation, this.selectedStatus,
            this.selectedType, this.selectedDate, this.selectedFromDate, this.selectedToDate, this.selectedWs, this.searchText, this.user.TCO_COMPANY_PK];
            const dso = {
            type: 'grid',
            selpro: 'hr_sel_1020020_att_abs',
            updpro: 'hr_upd_1020020_att_abs',
            para: pa,
            elname: [
                "_rowstatus", 'PK', 'THR_EMP_PK', 'THR_WS_PK', 'DATE_IN', 'IN_TIME', 'DATE_OUT', 'OUT_TIME', 'WORK_DT'
                , 'WT', 'OT', 'NT', 'NOT1', 'NOT2', 'HT', 'ABSENCE_TYPE_1', 'H1', 'ABSENCE_TYPE_2', 'H2', 'ABSENCE_PK', 'ABSENCE_PK2'
                , 'NOTE_ATT', 'TEMP_IN1', 'TEMP_OUT1', 'TEMP_IN2', 'TEMP_OUT2', 'TEMP_WT', 'TEMP_OT', 'TEMP_NT', 'TEMP_NT2', 'TEMP_NT3', 'TEMP_HT', 'CONFIRM'
                , 'THR_WORK_TIME_PK', 'NO_CAN_FLAG', 'DAY_TYPE'
                , '_rowstatus2'
            ],
            }

            this.$refs.idGrid.onDelete(dso);
        },

        cellChanged(args, rowData){
            let data = {...rowData};
            let col = args.datafield;

            if (data.N1 == "Y" && !data.checkCreate) {
                data.checkCreate = true;
                this.$refs.idGrid.onSet( "checkCreate", true);
                this.$refs.idGrid.onSet( "DATE_IN", null, true);
            }

            if(col === "IN_TIME" || col === "OUT_TIME" ) {
                data.WT = null;
                this.$refs.idGrid.onSet( "WT", null, true);
            }

        },


        async onSave() {
            //console.log(this.lstStatus2);
            let pa = [this.selectedOrg, this.selectedWg, this.selectedNation, this.selectedStatus,
            this.selectedType, this.selectedDate, this.selectedFromDate, this.selectedToDate, this.selectedWs, this.searchText, this.user.TCO_COMPANY_PK];
            const dso = {
            type: 'grid',
            selpro: 'hr_sel_1020020_att_abs',
            updpro: 'hr_upd_1020020_att_abs',
            para: pa,
            elname: [
                "_rowstatus", 'PK', 'THR_EMP_PK', 'THR_WS_PK', 'DATE_IN', 'IN_TIME', 'DATE_OUT', 'OUT_TIME','WORK_DT'
                , 'WT', 'OT', 'NT', 'NOT1', 'NOT2', 'HT', 'ABSENCE_TYPE_1', 'H1', 'ABSENCE_TYPE_2', 'H2', 'ABSENCE_PK', 'ABSENCE_PK2'
                , 'NOTE_ATT', 'TEMP_IN1', 'TEMP_OUT1', 'TEMP_IN2', 'TEMP_OUT2', 'TEMP_WT', 'TEMP_OT', 'TEMP_NT', 'TEMP_NT2', 'TEMP_NT3', 'TEMP_HT', 'CONFIRM'
                , 'THR_WORK_TIME_PK','NO_CAN_FLAG','DAY_TYPE'
                , '_rowstatus2'
            ],
            //requirecol: [
            //  'EMP_ID', 'ABSENCE_TYPE', "ABSENCE_DT", "ABSENCE_TIME"
            //]
            }

            this.$refs.idGrid.onSave(dso);

        },

        setRowNum(value) {
            this.rowNum = value;
        },


        cellClassName  (row, columnfield, value,rowdata) {
            if(rowdata.DAY_TYPE == "HOL") {
                return "cellHol1020020";
            }
            if(rowdata.DAY_TYPE == "SUN") {
                return "cellSun1020020";
            }
            return this.cellClassStatus(rowdata);
        },
       
        async onShowInfo(data) {
            if (data.column.datafield === 'EMP_ID' ) {
                let datas = data.data;
                this.params = [{ EMP_ID: datas.EMP_ID, WORK_DT: this._formatDateToSave(datas.WORK_DT)  }];
                //console.log(this.params);
                if (this.params.length>0) {
                    this.$refs.emptime.dialogIsShow = true;
                }


            }
        },
        async onReport() {
            let excel = [];
            let reportInfo = this.report1.find(x => x.CODE === this.selectedReport);
            let report_path = reportInfo.REPORT_PATH;
            let report_name = reportInfo.NAME + ".xlsx";
            let pa = [this.selectedOrg, this.selectedWg, this.selectedNation, this.selectedStatus,
            this.selectedType, this.selectedDate, this.selectedFromDate, this.selectedToDate, this.selectedWs, this.searchText, this.user.TCO_COMPANY_PK];
            //console.log(pa);
            var today = new Date();
            let reportHeader = {
                USER_NAME: this.user.USER_NAME,
                FROM_DT: this.selectedType == 1 ? this.convertdate(this.selectedDate) : this.convertdate(this.selectedFromDate),
                TO_DT: this.selectedType == 1 ? this.convertdate(this.selectedDate) : this.convertdate(this.selectedToDate),
                REPORT_DT:String(today.getDate()).padStart(2, '0') + '/' + String(today.getMonth() + 1).padStart(2, '0') + '/' + today.getFullYear()

            };
            switch (this.selectedReport) {
                case "01"://working time
                    {
                        excel =
                        [
                            {
                                sheet: 1,
                                insertRange: [
                                    { range: "A2:Z3", data: reportHeader },//header
                                ],
                                insertRows: [
                                    {                                     
                                        startRow: 7
                                        , proc: "hr_rpt_1020020_wt_nocache"
                                        , params: pa
                                        , dateColumns: ["JOIN_DT"]
                                        , stringColumns: ["EMP_ID"],
                                        total:
                                                [
                                                    {
                                                        column: null
                                                        , isDisplay: true
                                                        , type: "SUM"
                                                        , text: this.$t("Grand_Total:$[1] record(s)")
                                                        , isMerge: true
                                                        , isGrandTotal: true
                                                        , font: { size: 15, bold: true }
                                                        , merge: { from: 1, to: 9 }
                                                    },
                                                ]
                                    }
                                ],
                               
                            },
                        ];

                        break;
                    }
                case "02"://incorrect time
                    {
                        excel =
                            [
                                {
                                    sheet: 1,
                                    insertRange: [
                                        { range: "A2:Z3", data: reportHeader },//header
                                    ],
                                    insertRows: [
                                        {
                                            startRow: 7
                                            , proc: "hr_rpt_1020020_inc_nocache"
                                            , params: pa
                                            , dateColumns: ["JOIN_DT"]
                                            , stringColumns: ["EMP_ID"],
                                            total:
                                                [
                                                    {
                                                        column: null
                                                        , isDisplay: true
                                                        , type: "SUM"
                                                        , text: this.$t("Grand_Total:$[1] record(s)")
                                                        , isMerge: true
                                                        , isGrandTotal: true
                                                        , font: { size: 15, bold: true }
                                                        , merge: { from: 1, to: 10 }
                                                    },
                                                ]
                                        }
                                    ],

                                },
                            ];

                        break;
                    }
                case "03"://absence time
                    {
                        excel =
                            [
                                {
                                    sheet: 1,
                                    insertRange: [
                                        { range: "A2:Z3", data: reportHeader },//header
                                    ],
                                    insertRows: [
                                        {
                                            startRow: 7
                                            , proc: "hr_rpt_1020020_abs_nocache"
                                            , params: pa
                                            , dateColumns: ["JOIN_DT","ABSENCE_DT"]
                                            , stringColumns: ["EMP_ID"],
                                            total:
                                                [
                                                    {
                                                        column: null
                                                        , isDisplay: true
                                                        , type: "SUM"
                                                        , text: this.$t("Grand_Total:$[1] record(s)")
                                                        , isMerge: true
                                                        , isGrandTotal: true
                                                        , font: { size: 15, bold: true }
                                                        , merge: { from: 1, to: 9 }
                                                    },
                                                ]
                                        }
                                    ],

                                },
                            ];

                        break;
                    }
                default: report_path = ""; break;
            }


            const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params: { template: report_path, excel: JSON.stringify(excel) } });

            if (res && res.size > 0) {
                this._ExcelSaveAs(res, report_name);
            } else {
                this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
            }

        },
        convertdate(str) {
            let d = new Date(str.substr(0, 4), str.substr(4, 2), str.substr(6, 2));
            let ye = new Intl.DateTimeFormat('en', { year: 'numeric' }).format(d);
            let mo = new Intl.DateTimeFormat('en', { month: 'numeric' }).format(d)-1;
            let da = new Intl.DateTimeFormat('en', { day: 'numeric' }).format(d);
            return da + "/" + mo + "/" + ye;
        }

    }


  }
</script>
<style >
    .cellHol1020020{
        background-color: #eb8c34 !important;
    }
    .cellSun1020020{
        background-color: #3bb7ff !important;
    }
</style>