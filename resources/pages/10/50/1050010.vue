<template>
  <div>
    <GwGridLayout dense align="start" containerClass="py-0" @callBackHeight="parentLayoutHeight = $event">
      <GwGridLayout colspan="3" child dense @callBackHeight="childLayoutHeight = $event">
        <GwFlexBox justify="space-between">
          <BaseDatePicker outlined default year :label="$t('evaluation_year')" v-model="evaluationYear" />
          <v-spacer></v-spacer>
          <BaseButton btn_type="text" :btn_text="$t('search')" @onclick="onBtnClick('search')" />
        </GwFlexBox>
        <BaseGridView
          ref="gridEvaPeriodList"
          :editable="false"
          :fixselectionmode="'singlecell'"
          :height="gridEvaPeriodListHeight"
          :headertype="1"
          :header="evaPeriodListHeaders"
          sel_procedure="HR_SEL_1050010_GET_EVA_PERIOD"
          :filter_paras="[evaluationYear]"
          @cellClick="onEvaPeriodListCellClick"
        />        
      </GwGridLayout>
      <GwGridLayout colspan="9" child dense align="start">
        <GwFlexBox colspan="5" justify="space-between" :noWrap="true">
          <v-sheet class="mr-2" width="33%">
            <BaseDatePicker default outlined year :label="$t('evaluation_year')" :clearable="false" v-model="masterData.EVA_YYYY" />
          </v-sheet>
          <v-sheet class="mr-2" width="33%">
            <BaseSelect outlined item-value="CODE" item-text="NAME" :label="$t('eva_type')" :lstData="evaTypeList" v-model="masterData.EVA_TYPE" />
          </v-sheet>
          <v-sheet width="33%">
            <BaseInput outlined :label="$t('eva_name')" v-model="masterData.EVA_NAME" />
          </v-sheet>
        </GwFlexBox>
        <BaseSelect colspan="2" outlined item-value="CODE" item-text="NAME" :label="$t('score_by')" :lstData="scoreByList" v-model="masterData.SCORE_BY" />
        <BaseSelect colspan="2" outlined item-value="CODE" item-text="NAME" :label="$t('score_type')" :lstData="scoreTypeList" v-model="masterData.SCORE_TYPE" />
        <GwFlexBox colspan="3" justify="end" :noWrap="true">
          <BaseButton btn_type="text" :btn_text="$t('new')" @onclick="onBtnClick('new')"  />
          <BaseButton btn_type="text" :btn_text="$t('save')" @onclick="onBtnClick('save')" :disabled="isProcessing || masterData.CLOSE_YN == 'Y'"/>
          <BaseButton btn_type="text" :btn_text="$t('delete')" @onclick="onBtnClick('confirmDelete')" :disabled="isProcessing || masterData.CLOSE_YN == 'Y'"/>
        </GwFlexBox>
        
        <GwFlexBox colspan="5" :noWrap="true">
          <v-sheet class="mr-2" width="50%">
            <BaseDatePicker default outlined :label="$t('eva_period_from')" v-model="masterData.EVA_FRDATE" />
          </v-sheet>
          <v-sheet width="50%">
            <BaseDatePicker default outlined :label="$t('eva_period_to')" v-model="masterData.EVA_TODATE" />
          </v-sheet>
        </GwFlexBox>
        <GwFlexBox colspan="4" :noWrap="true">
          <v-sheet class="mr-2" width="50%">
            <BaseDatePicker default outlined :label="$t('eva_schedule_from')" v-model="masterData.SCHEDULE_FROM" />
          </v-sheet>
          <v-sheet width="50%">
            <BaseDatePicker default outlined width="50%" :label="$t('eva_schedule_to')" v-model="masterData.SCHEDULE_TO" />
          </v-sheet>
        </GwFlexBox>
        <GwFlexBox colspan="3" justify="end" :noWrap="true">
          <BaseButton btn_type="text" :btn_text="$t('close')" @onclick="onBtnClick('close')"  :disabled="isProcessing || masterData.CLOSE_YN == 'Y'" />
          <BaseButton btn_type="text" :btn_text="$t('open')" @onclick="onBtnClick('open')" :disabled="isProcessing || masterData.CLOSE_YN == 'N'"/>
        </GwFlexBox>

        <BaseSelect colspan="5" outlined :label="$t('manager_line')" :lstData="managerLineList" v-model="masterData.NUM_OF_MANAGER" />
        <GwFlexBox colspan="4" :noWrap="true">
          <v-sheet class="mr-2" width="50%">
            <BaseDatePicker default outlined :label="$t('join_dt_from')" v-model="masterData.JOINED_FDATE" />
          </v-sheet>
          <v-sheet width="50%">
            <BaseDatePicker default outlined :label="$t('join_dt_to')" v-model="masterData.JOINED_TDATE" />
          </v-sheet>
        </GwFlexBox>
        <div colspan="3" class="red--text font-weight-bold text-right w-100">
          <span v-if="masterData.CLOSE_YN == 'Y'">{{ $t('close_by') }}: {{ masterData.CLOSE_BY}},<br/>{{ masterData.CLOSE_DT}}</span>
        </div>
        <BaseTextarea colspan="12" outlined rows="3" :label="$t('description')" v-model="masterData.DESCRIPTION" />
        <BaseGridView
          colspan="12"
          ref="gridSummary"             
          :editable="false"
          :fixselectionmode="'singlecell'"
          :headertype="1"
          :height="gridSummarylHeight" 
          :header="summaryHeaders"
        />
      </GwGridLayout>
    </GwGridLayout>
    <confirm-dialog ref="confirmDialog" @onConfirm="onBtnClick('delete')" />
  </div>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
  },

  data: () => ({
    parentLayoutHeight: 0,
    childLayoutHeight: 0,
    evaluationYear: null,
    closeFlag:null,
    evaTypeList: [],
    scoreByList: [],
    scoreTypeList: [],
    managerLineList: [
      { value: 1, text: 1 },
      { value: 2, text: 2 },
      { value: 3, text: 3 },
      { value: 4, text: 4 }
    ],
    masterData: {},
    evaPeriodListHeaders:[],
    summaryHeaders:[],
    defaultJoinDate: "",

    dsoOpenClose: {
        type: "process",
        updpro: 'hr_pro_1050010_close_period',
    },

    dsoGroupSummary: {
        type: 'grid',
        selpro: 'hr_sel_1050010_group_summary',
    },


  }), 

  async created() {
    await this.getDefaultJoinDate();
    this.createHeader();
    const listCommonCode = await this._getCommonCode2(["HR0245", "HR0246", "HR0247"], this.user.TCO_COMPANY_PK);
    this.evaTypeList = listCommonCode[0];
    this.scoreByList = listCommonCode[1];
    this.scoreTypeList = listCommonCode[2];
    this.initMaster();    
  },

  async mounted() {
    await this.$nextTick();
    this.$refs.gridEvaPeriodList.loadData();
  },

  computed: {
    user() { return this.$store.getters["auth/user"]; },
    gridEvaPeriodListHeight() {
      return this._calculateHeight(this.childLayoutHeight, 90)
    },
    gridSummarylHeight() {
      return this._calculateHeight(this.childLayoutHeight, 65)
    }
  },

  watch: {
    evaluationYear(val) {
      setTimeout(() => {
        this.$refs.gridEvaPeriodList.loadData();      
      }, 500);
    },
    'masterData.NUM_OF_MANAGER': function(val) {
      if(val && val > 0) {
        this.createHeaderSummary();
      }
    },
  },

  methods: {
    async getDefaultJoinDate() {
      const { data } = await this.$axios.$post("dso/callproc", { proc: "HR_SEL_1050010_GET_JOIN_DT" });
      this.defaultJoinDate = data.length ? data[0].JOIN_DT : "";
    },

    createHeader(){
      this.evaPeriodListHeaders = [
        {   title: ("seq"),   field: "ROWNUM",   editable: false,  type: ""},
        {   title: ("eva_id"),   field: "EVA_ID",   editable: false,  type: "", visible:false},
        {   title: ("eva_name"),   field: "EVA_NAME",   editable: false,   type: ""},
        {   title: ("eva_period_from"),   field: "EVA_FRDATE",   editable: false,   type: "date"},
        {   title: ("eva_period_to"),   field: "EVA_TODATE",   editable: false,  type: "date"}
      ];     
      
      this.createHeaderSummary();
    },

    createHeaderSummary(){
      this.summaryHeaders = [
        {   title: ("org"),   field: "ORG_NM",   editable: true,  width: "16.66%" ,  type: ""},
        {   title: ("eva_group_id"),   field: "GROUP_ID",   editable: true,  width: "16.66%" ,  type: ""},
        {   title: ("eva_group"),   field: "GROUP_NM",   editable: true,  width: "16.66%" ,  type: ""},
        {   title: ("total_eva"),   field: "TOTAL_EVA",   editable: true,  width: "16.66%" ,  type: ""},
        {   title: ("total_self_eva"),   field: "L0_EVALUATED",   editable: true,  width: "16.66%" ,  type: ""},
        {   title: ("total_eva_1st"),   field: "L1_EVALUATED",   editable: true,  width: "16.66%" ,  type: "", visible: 1 <= this.masterData.NUM_OF_MANAGER},
        {   title: ("total_eva_2nd"),   field: "L2_EVALUATED",   editable: true,  width: "16.66%" ,  type: "", visible: 2 <= this.masterData.NUM_OF_MANAGER},
        {   title: ("total_eva_3rd"),   field: "L3_EVALUATED",   editable: true,  width: "16.66%" ,  type: "", visible: 3 <= this.masterData.NUM_OF_MANAGER},
        {   title: ("total_eva_4rd"),   field: "L4_EVALUATED",   editable: true,  width: "16.66%" ,  type: "", visible: 4 <= this.masterData.NUM_OF_MANAGER},
        {   title: ("total_eva_5rd"),   field: "L5_EVALUATED",   editable: true,  width: "16.66%" ,  type: "", visible: 5 <= this.masterData.NUM_OF_MANAGER}
      ];
    },

    onBtnClick(type) {
      switch (type) {
        case "search":
          this.$refs.gridEvaPeriodList.loadData();
          break;
        case "new":
          this.initMaster();
          break;
        case "save":
          this.dsoMaster("update", this.masterData)
          break;
        case "confirmDelete":
          if(this.masterData._rowstatus === "u") {
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_delete"), "warning", false);
          }
          break;
        case "delete":
          this.masterData._rowstatus = "d";
          this.dsoMaster("update", this.masterData);
          break;
        case "close":
          this.closeFlag = 'Y';
          this.onProcessConfirm("CLOSE", this.onOpenClose);
          break;
        case "open":
          this.closeFlag = 'N';
          this.onProcessConfirm("CLOSE", this.onOpenClose);
          break;
        default:
          break;
      }
    },

    initMaster() {
      const params = [
        "PK","EVA_YYYY","EVA_SEQ","NUM_OF_MANAGER","EVA_NAME","EVA_FNAME","EVA_LNAME","EVA_TYPE","SCORE_BY","SCORE_TYPE"
        ,"EVA_FRDATE","EVA_TODATE","SCHEDULE_FROM","SCHEDULE_TO","JOINED_FDATE","JOINED_TDATE","DESCRIPTION","REMARK","CLOSE_YN","CLOSE_DT","CLOSE_BY","TCO_COMPANY_PK"     
      ];

      const defaultMaster = {
        EVA_TYPE: this.evaTypeList[0].CODE,
        SCORE_BY: this.scoreByList[0].CODE,
        SCORE_TYPE: this.scoreTypeList[0].CODE,
        NUM_OF_MANAGER: 1,
        TCO_COMPANY_PK: this.user.TCO_COMPANY_PK,
        JOINED_FDATE: this.defaultJoinDate
      }
      this.masterData = { ...this._initObject(params), ...defaultMaster };

      this.masterData.CLOSE_YN = 'N';
    },

    async onEvaPeriodListCellClick({ data }) {
      await this.dsoMaster("select", data.PK); 
      await this.$nextTick(() => {
        this.getEvaGroupSummary()
      });
    },

    async dsoMaster(action, PK) {
      await this._dsoCall({
        type: "control",
        selpro: "HR_SEL_1050010_EVA_PERIOD_M",
        updpro: "HR_UPD_1050010_EVA_PERIOD_M",
        para: [ PK ],
        elname: [
          "_rowstatus",  "PK","EVA_YYYY","EVA_TYPE","EVA_NAME","SCORE_BY","SCORE_TYPE",
          "EVA_FRDATE","EVA_TODATE","SCHEDULE_FROM","SCHEDULE_TO","NUM_OF_MANAGER","JOINED_FDATE","JOINED_TDATE","DESCRIPTION","TCO_COMPANY_PK"
        ],
        data: this.masterData        
      }, action, action === "select" ? false : true).then((result) => {
        if (result ) {
          switch (action) {
            case "select":
              this.masterData = result ? {...result, _rowstatus: "u" } : {};
              break;
            case "update":
              this.masterData = result ? {...result, _rowstatus: "u" } : {};
              this.$refs.gridEvaPeriodList.loadData();            
              break;
            default:
              break;
          }
        }
      })
    },

    async onOpenClose(){
      if(this.masterData && this.masterData.PK > 0) {
        this.dsoOpenClose.para = [this.masterData.PK, this.closeFlag];
        const result = await this._dsoCall(this.dsoOpenClose, 'process', true);
        if(result) {
          await this.dsoMaster("select", this.masterData.PK); 
        }
      }else {
        this.showNotification("warning", this.$t("please_select_period"), '');
      }
      
    },

    async getEvaGroupSummary(){
      this.dsoGroupSummary.para = [this.masterData.PK];
      this.$refs.gridSummary.onSearch(this.dsoGroupSummary);
    },
  },
};
</script>
