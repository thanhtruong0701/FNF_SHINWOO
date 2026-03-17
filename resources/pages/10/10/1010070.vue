<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col cols="12" lg="4" class="px-1 py-1" v-show="search_yn">
        <v-card class="px-0 py-0 100vh " :height="limitHeight" outlined>
          <v-row no-gutters >
            <BaseSelect :label="$t('biz_place')" multiple v-model="selectedBizPlace" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" outlined class="w100 px-1 py-1"/>
          </v-row>

          <v-row no-gutters>
            <v-col cols="12" md="6" class="px-1 py-1">
              <BaseSelect :outlined="true"   item-value="PK" item-text="TEXT" :label="$t('org')" :lstData="orgListDisplay" v-model="selectedOrg" 
                prepend-inner-icon="mdi-microsoft-xbox-controller-menu" @click:prepend-inner="openOrgList"
              > </BaseSelect>
            </v-col>
            <v-col cols="12" md="6" class="px-1 py-1">
              <BaseSelect  :outlined="true" item-value="CODE" item-text="NAME" :label="$t('nation')" :lstData="nationList" v-model="selectedNation" > </BaseSelect>
            </v-col>
          </v-row>

          <v-row no-gutters>
            <v-col cols="12" md="6" class="px-1 py-1">
              <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('employee_type')" :lstData="employeeTypeList" v-model="selectedEmployeeType" > </BaseSelect>
            </v-col>
            <v-col cols="12" md="6" class="px-1 py-1">
              <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('status')" :lstData="statusList" v-model="selectedStatus" > </BaseSelect>
            </v-col>
          </v-row>

          <v-row no-gutters class="d-flex">
            <BaseInput :outlined="true"   :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch" class="d-flex justify-start px-1 py-1" style="width: 90% !important" ></BaseInput>
            <v-spacer></v-spacer>
            <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="onSearch" class="d-flex justify-end px-1 py-1"/>
          </v-row>

          <v-row no-gutters class="d-flex align-center ">
              <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('report_list')" :lstData="reports" v-model="selectedReport" class="d-flex justify-start pl-1 pr-2 py-1"   style="width: 90% !important"   > </BaseSelect>
              <v-spacer></v-spacer>
              <BaseButton btn_type="icon" icon_type="excel" :btn_text="$t('print')" @onclick="onProcessConfirm('EXPORT', onReport)" v-bind:disabled.sync="isProcessing" v-if="!isPrinting" class="d-flex justify-end px-1 py-1"/>
              <v-progress-circular  color="blue darken-1"  indeterminate v-else class="d-flex justify-end px-1 py-1"></v-progress-circular>
          </v-row>

          <BaseGridView :headertype="1" ref='idGrid'
            :header="header" :height="limitHeightGrid"
            @cellClick="cellClick"
          ></BaseGridView>

        </v-card>
      </v-col>
      <v-col cols="12" :lg="search_yn ? 8 : 12" class="px-1 py-1">
        <v-card >
          <v-row no-gutters class="px-2 py-2">
            <BaseButton btn_type="default" icon_type="hide_search_panel" :btn_text="$t('hide_search_panel')" v-if="search_yn" mdi-icon="mdi-backburger" @onclick="search_yn=!search_yn" />
            <BaseButton btn_type="default" icon_type="show_search_panel" :btn_text="$t('show_search_panel')"   v-else mdi-icon="mdi-forwardburger" @onclick="search_yn=!search_yn" />
          </v-row>
        </v-card>

        <v-row no-gutters class="px-1 py-2">
          <v-col cols='12' lg='3' class="px-1 py-1 d-flex align-center justify-space-between">
            <BasePhoto v-model="data.PHOTO_PK" ref="photo" readonly class=""></BasePhoto>
          </v-col>
          <v-col cols='12' lg='9' class="px-0 py-0">
            <v-row no-gutters>
              <v-col md="4"  class="px-1 py-1">
                <BaseInput  outlined  :label="$t('biz_place')" v-model="data.TCO_BUSPLACE_NM" readonly></BaseInput>
              </v-col>
              <v-col md="4"  class="px-1 py-1">
                <BaseSelect :outlined="true" null item-value="PK" item-text="TEXT" :label="$t('org')" :lstData="orgList" v-model="data.TCO_ORG_PK" readonly  > </BaseSelect>
              </v-col>
              <v-col md="4"  class="px-1 py-1">
                <BaseInput  outlined  :label="$t('work_group')" v-model="data.WORKGROUP_NM" readonly></BaseInput>
              </v-col>
            </v-row>
            <v-row no-gutters>
              <v-col cols='12' md='4' class='px-0 py-0'>
                <v-row no-gutters align="center">
                  <v-col cols='12' md="1" class="px-1 py-1">
                    <v-badge  offset-x='55'  color="green" :content="$t('by_hand')" style="font-size: 0.35rem">
                      <BaseCheckbox  v-model="data.ID_BY_HAND"   color="red darken-3" true-value="Y" false-value="N" readonly></BaseCheckbox>
                    </v-badge>
                  </v-col>
                  <v-col cols='12' md="6" class="px-1 py-1">
                    <BaseInput  outlined  :label="$t('emp_id')" v-model="data.EMP_ID" readonly></BaseInput>
                  </v-col>
                  <v-col cols='12' md="5" class="px-1 py-1">
                    <BaseInput  outlined  :label="$t('id_num')" v-model="data.ID_NUM" readonly></BaseInput>
                  </v-col>
                </v-row>
              </v-col>
              <v-col cols='12' lg='4' class='px-0 py-0'>
                <v-row  no-gutters>
                  <v-col cols='12' lg='6' class="px-1 py-1">
                    <BaseDatePicker  :outlined="true" :label="$t('join_dt')" v-model="data.JOIN_DT" null readonly></BaseDatePicker>
                  </v-col>
                  <v-col cols='12' lg='6' class="px-1 py-1">
                    <BaseDatePicker :outlined="true" :label="$t('left_dt')" v-model="data.LEFT_DT" null readonly></BaseDatePicker>
                  </v-col>
                </v-row>
              </v-col>
              <v-col cols='12' lg='4' class="px-1 py-1">
                <BaseInput  outlined  :label="$t('resign_type')" v-model="data.RESIGN_TYPE" readonly></BaseInput>
              </v-col>
            </v-row>

            <v-row no-gutters>
              <v-col cols='12' lg='4' class="px-1 py-1">
                <BaseInput  outlined  :label="$t('full_name')" v-model="data.FULL_NAME" readonly></BaseInput>
              </v-col>
              <v-col cols='12' lg='4' class="px-0 py-0">
                <v-row  no-gutters>
                  <v-col cols='12' lg='6' class="px-1 py-1">
                    <BaseInput  outlined  :label="$t('job_type')" v-model="data.JOB_TYPE" readonly></BaseInput>
                  </v-col>
                  <v-col cols='12' lg='6' class="px-1 py-1">
                    <BaseInput  outlined  :label="$t('pos_type')" v-model="data.POS_TYPE" readonly></BaseInput>
                  </v-col>
                </v-row>
              </v-col>
              <v-col cols='12' lg='4' class="px-1 py-1">
                <BaseInput  outlined  :label="$t('emp_type')" v-model="data.EMPLOYEE_TYPE" readonly></BaseInput>
              </v-col>
            </v-row>
            
            <v-row no-gutters>
              <BaseInput  outlined  :label="$t('permanent_addr')" v-model="data.PERMANENT_ADDR" class="px-1 py-1 w-100" readonly></BaseInput>
            </v-row>

            <v-row no-gutters >
              <BaseInput  outlined  :label="$t('present_addr')" v-model="data.PRESENT_ADDR" class="px-1 py-1 w-100" readonly></BaseInput>
            </v-row>
          </v-col>
        </v-row>

        <BaseTabs>
          <BaseTab :name="$t('personal')">
            <v-row no-gutters>
              <v-col cols='12' lg='3' class="px-1 py-1">
                <BaseInput  outlined  :label="$t('nation')" v-model="data.NATION" readonly></BaseInput>
              </v-col>
              <v-col cols='12' lg='3' class="px-1 py-1">
                <BaseInput  outlined  :label="$t('tel')" v-model="data.TEL" readonly></BaseInput>
              </v-col>
              <v-col cols='12' lg='6' class="px-1 py-1">
                <BaseInput  outlined  :label="$t('email')" v-model="data.EMAIL" readonly></BaseInput>
              </v-col>
            </v-row>

            <v-row no-gutters>
              <v-col cols='12' lg='3'  class="px-1 py-1">
                <BaseDatePicker  :outlined="true"      :label="$t('birth_dt')"  v-model="data.BIRTH_DT"  null readonly ></BaseDatePicker>
              </v-col>

              <v-col cols='12' lg='3'  class="px-1 py-1">
                <BaseInput  outlined  :label="$t('place_birth')" v-model="data.PLACE_BIRTH" readonly></BaseInput>
              </v-col>

              <v-col cols='12' lg='3' class="px-1 py-1">
                <BaseInput  outlined  :label="$t('gender')" v-model="data.SEX" readonly></BaseInput>
              </v-col>

              <v-col cols='12' lg='3' class="px-1 py-1">
                <BaseSelect :outlined="true"  item-value="CODE" item-text="NAME" :label="$t('marital_status')" :lstData="maritalList" v-model="data.MARRIED_YN" null readonly> </BaseSelect>
              </v-col>
            </v-row>

            <v-row no-gutters>
              <v-col cols='12' lg='3' class="px-1 py-1">
                <BaseInput  outlined  :label="$t('person_id')" v-model="data.PERSON_ID" readonly></BaseInput>
              </v-col>

              <v-col cols='12' lg='3' class="px-1 py-1">
                <BaseDatePicker  :outlined="true"      :label="$t('issue_dt')" v-model="data.ISSUE_DT" null readonly ></BaseDatePicker>
              </v-col>

              <v-col cols='12' lg='3' class="px-1 py-1">
                <BaseInput  outlined  :label="$t('place_per_id')" v-model="data.PLACE_PER_ID" readonly></BaseInput>
              </v-col>

              <v-col cols='12' lg='3' class="px-1 py-1">
                <BaseInput  outlined  :label="$t('native_country')" v-model="data.NATIVE_COUNTRY" readonly></BaseInput>
              </v-col>
            </v-row>

            <v-row no-gutters>
              <v-col cols='12' lg='3' class="px-1 py-1">
                <BaseInput  outlined  :label="$t('edu_type')" v-model="data.EDU_TYPE" readonly></BaseInput>
              </v-col>

              <v-col cols='12' lg='3' style="display:none" class="px-1 py-1">
                <BaseInput  outlined  :label="$t('ethnic_type')" v-model="data.ETHNIC_TYPE" readonly></BaseInput>
              </v-col>

              <v-col cols='12' lg='3' class="px-1 py-1">
                <BaseInput  outlined  :label="$t('relig_type')" v-model="data.RELIG_TYPE" readonly></BaseInput>
              </v-col>
            </v-row>
            
          </BaseTab>

          <BaseTab :name="$t('experience')" :eager="true">
            <BaseGridView :headertype="1" ref='idGridEXP' 
              :height="400" :header="headerEXP" :editable="false"
            ></BaseGridView>
          </BaseTab>

          <BaseTab :name="$t('education')" :eager="true">
            <BaseGridView :headertype="1" ref='idGridEDU' 
              :height="400" :header="headerEDU" :editable="false"
            ></BaseGridView>
          </BaseTab>

          <BaseTab :name="$t('other_information')" :eager="true">
            <BaseGridView :headertype="1" ref='idGridOTHER' 
              :height="400" :header="headerOTHER" :editable="false"
            ></BaseGridView>
          </BaseTab>
        </BaseTabs>
      </v-col>
    </v-row>

    <OrganizationDialog ref="orgDialog" :height="400" @callback="callbackOrg" :biz_place="selectedBizPlace"></OrganizationDialog>
  </v-container>
</template>

<script>
import OrganizationDialog from '@/components/dialog/OrganizationDialog.vue';

export default {
  layout: 'default',
  middleware: 'user',

  components: { 
    OrganizationDialog
  },

  data: () => ({
    search_yn: true,
    isPrinting:false,
    header:[],
    headerEXP:[],
    headerEDU:[],
    headerOTHER:[],
    reports:[],

    bizPlaceList:[],
    orgList: [],
    orgListDisplay: [],
    nationList:[],
    statusList:[],
    employeeTypeList: [],
    maritalList:[],

    selectedCompany: null,
    selectedBizPlace: [],
    selectedOrg: null,
    selectedNation: 'ALL',
    selectedStatus: 'A',
    selectedEmployeeType: 'ALL',
    searchText:'',
    selectedReport:null,

    data:{},

    dsoSearch: {
      type: 'grid',
      selpro: 'hr_sel_1010070_search_emp_biz',
    },

    dsoEXP: {
      type: 'grid',
      selpro: 'hr_sel_1010015_EXP',
    },

    dsoEDU: {
      type: 'grid',
      selpro: 'hr_sel_1010015_edu',
    },

    dsoOTHER: {
      type: 'grid',
      selpro: 'hr_sel_1010015_OTHER',
    },

    reportjs:null
  }),

  computed:
  {
    user: function() {
        return this.$store.getters["auth/user"];
    },
    limitHeight() { return this.windowHeight - 120 },
    limitHeightGrid() { return this.limitHeight - 48*5 },
  },

  created() {
    this.prepareCommonData();

    this.reportjs = require("./js/1010070.js");
    if(!!this.reportjs) {
        Object.assign(this, this.reportjs.default);
    }
  },

  watch: {
    selectedOrg: function(value) {
      if(value) {
          let selOrg = this.orgList.find( q=> q["PK"]  == value );
          if( this.selectedCompany == selOrg["TCO_COMPANY_PK"]) return;
          this.selectedCompany = selOrg["TCO_COMPANY_PK"];
          this.getDynamicData();
      }
    },
    selectedBizPlace:{
        immediate:true,
        handler: function (value) {
          this.filterOrgByBiz(value);
        }
    }
  },

  methods: {
    async prepareCommonData(){
      this.bizPlaceList = await this._getBizPlaceBuUser(this.user.PK);
      this.selectedBizPlace = this.bizPlaceList.map( q => { return q["PK"]});
      this.orgList = await this._getOrgByUser(this.user.PK);
      this.orgListDisplay = [...this.orgList];

      this.maritalList = [
        { CODE: "N", NAME: this.$t("single")},
        { CODE: "Y", NAME: this.$t("married")},
        { CODE: "D", NAME: this.$t("divorced")},
      ];

      this.header = [
        { title: "emp_id"     , field:"EMP_ID" , editable: false  , type: "", fixed:true},
        { title: "full_name"  , field:"FULL_NAME" , editable: true  , type: "", width: 200},
        { title: "sex"        , field:"SEX" , editable: true  , type: ""},
        { title: "join_dt"    , field:"JOIN_DT_GRID" , editable: false  , type: "date"  },
      ];

      this.headerEXP = [
          { title: ("com_nm"),  field: "COM_NM",  editable: true, type: "", width: 200},
          { title: ("start_dt"),  field: "START_DT",  editable: true, type: "date"},
          { title: ("end_dt"),  field: "END_DT",  editable: true, type: "date"},
          { title: ("position"),  field: "POSITION",  editable: true, type: "", width: 200},
          { title: ("duties"),  field: "DUTIES",  editable: true, type: "", width: 200},
          { title: ("reason_left"),  field: "REASON_LEFT",  editable: true, type: "", width: 200},
          { title: ("remark"),  field: "REMARK",  editable: true, type: "", width: 200},
      ];

      this.headerEDU = [
          { title: ("e_name"),  field: "E_NAME",  editable: true, type: "", width: 200},
          { title: ("start_dt"),  field: "START_DT",  editable: true, type: "date"},
          { title: ("end_dt"),  field: "END_DT",  editable: true, type: "date"},
          { title: ("major"),  field: "MAJOR",  editable: true, type: "", width: 200},
          { title: ("result"),  field: "RESULT",  editable: true, type: "", width: 200},
          { title: ("remark"),  field: "REMARK",  editable: true, type: "", width: 200},
      ];

      this.headerOTHER = [
        { title: ("note_1"),  field: "NOTE_1",  editable: true, type: "", width: 200},
        { title: ("note_2"),  field: "NOTE_2",  editable: true, type: "", width: 200},
        { title: ("note_3"),  field: "NOTE_3",  editable: true, type: "", width: 200},
        { title: ("note_4"),  field: "NOTE_4",  editable: true, type: "", width: 200},
        { title: ("note_5"),  field: "NOTE_5",  editable: true, type: "", width: 200},
      ];
      
    },

    async getDynamicData(){
      let parentCodes = [ "HR0009", "HR0022", "HR0017" ] ;
      let listCommonCode = await this._getCommonCode2( parentCodes,  this.selectedCompany  );

      this.nationList = listCommonCode[0];
      this.statusList = listCommonCode[1];
      this.employeeTypeList = listCommonCode[2];
      this.nationList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
      this.employeeTypeList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });
      this.statusList.unshift({ CODE:'ALL', NAME:this.$t("select_all") });

      this.reports = await  this._getReportList('1010070', '', this.selectedCompany);
    },

    openOrgList() {
      this.$refs.orgDialog.dialogIsShow = true;
    },

    callbackOrg(data) {
      if (data) {
        this.selectedOrg = data.PK;
      }
    },

    filterOrgByBiz(selectedBiz) {
      if (selectedBiz && Array.isArray(selectedBiz)) {
        this.orgListDisplay = this.orgList.filter(q => {
          if (q["ORG_TYPE"] == '01') return true; //head center ko co biz
          else {
            return selectedBiz.some(a => a == q["TCO_BUSPLACE_PK"]);
          }
        });
      }
    },

    async cellClick(data) {
      if(data.data) {
        this.$nextTick(async () => {
          this.data = {...data.data};
          await this.onSearchEXP();
          await this.onSearchEDU();
          await this.onSearchOTHER();
        });
      }
    },

    async onSearch(){
      this.dsoSearch.para = [ this.selectedOrg, this.selectedNation, this.selectedStatus, this.selectedEmployeeType, this.searchText, this.selectedBizPlace ? this.selectedBizPlace.join(',') :'' ];
      this.$refs.idGrid.onSearch(this.dsoSearch);
    },

    async onSearchEXP(){
      this.dsoEXP.para = [this.data.PK];
      this.$refs.idGridEXP.onSearch(this.dsoEXP);
    },

    async onSearchEDU(){
      this.dsoEDU.para =  [this.data.PK];
      this.$refs.idGridEDU.onSearch(this.dsoEDU);
    },

    async onSearchOTHER(){
      this.dsoOTHER.para =  [this.data.PK];
      this.$refs.idGridOTHER.onSearch(this.dsoOTHER);
    },

    async onReport(){
      this.isPrinting = true;

      let reportInfo = this.reports.find( q => q["CODE"] == this.selectedReport);
      let selectedData = this.$refs.idGrid.onSelectedData();
      if(selectedData) {
        selectedData = !Array.isArray(selectedData) ?  [selectedData] : selectedData;

        let empPKs = selectedData.map(q => q["PK"]);
        await this.print(this, reportInfo, empPKs);
      }
      this.isPrinting = false;
    },

  }
}
</script>

<style scoped>
  div[null] :deep() div.v-input__slot {
    background-color: white !important;
  }
  div[readonly="readonly"] :deep() div.v-input__slot {
    background-color: white !important;
  }
</style>