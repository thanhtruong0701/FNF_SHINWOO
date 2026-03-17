<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <BaseTabs ref="tabs">
      <BaseTab :name="$t('management')">
        <hr-basic-filter-biz   :isProcess="isProcessing"
          :buttons="button1"   @onsearch="onSearch" @onsave="onSave"  
          @orgchanged="orgchanged" @bizchanged="bizchanged"
        ></hr-basic-filter-biz>

        <v-row no-gutters class="px-2 py-0" justify="start" align="center">
          <v-col cols="12" lg="3" class="px-1 py-1">
            <v-row no-gutters>
              <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('cost_group')" :lstData="costgroupList" v-model="selectedCostgroup" > </BaseSelect>
              <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet('cost_group')"  />
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class="px-1 py-1">
            <v-row no-gutters>
              <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('cost_kind')" :lstData="costkindList" v-model="selectedCostkind" > </BaseSelect>
              <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet('cost_kind')"  />
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class="px-1 py-1">
            <v-row no-gutters justify="start" align="center">
              <v-col cols="12" md="11">
                <BaseInput :outlined="true"  :label="$t('cost_center')" v-model="selectedCostCenterName" readonly @click="openCostCenter('tab1')"  ></BaseInput>
              </v-col>
              <v-col cols="12" md="1">
                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet('cost_center')"  />
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class="px-1 py-1">
            <v-row no-gutters justify="start" align="center">
              <v-col cols="12" md="11">
                <BaseDatePicker :outlined="true"  month default v-model="selectedMonth"   :label="$t('month')"  class="px-0"></BaseDatePicker>
              </v-col>
              <v-col cols="12" md="1">
                <BaseButton btn_type="icon" icon_type="approve" :btn_text="$t('apply')" @onclick="onProcessConfirm('apply', onApply)"  />
              </v-col>
            </v-row>
          </v-col>
        </v-row>

        <BaseGridView ref='idGrid' 
          :headertype="1" :header="header1"
          :editable="true"  :height="limitHeight"
          @cellClick="openGridDialog"
        ></BaseGridView>
      </BaseTab>

      <BaseTab :name="$t('check')" :eager="false">
        <hr-basic-filter-biz   :isProcess="isProcessing"
          :buttons="button2"   @onsearch="onSearch2" @onsave="onSave2"  
          @orgchanged="orgchanged2" @bizchanged="bizchanged2"
        ></hr-basic-filter-biz>

        <v-row no-gutters class="px-2 py-0" justify="start" align="center">
          <v-col cols="12" lg="3" class="px-1 py-1">
            <v-row no-gutters>
              <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('cost_group')" :lstData="costgroupList2" v-model="selectedCostgroup2" > </BaseSelect>
              <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet2('cost_group')"  />
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class="px-1 py-1">
            <v-row no-gutters>
              <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('cost_kind')" :lstData="costkindList2" v-model="selectedCostkind2" > </BaseSelect>
              <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet2('cost_kind')"  />
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class="px-1 py-1">
            <v-row no-gutters justify="start" align="center">
              <v-col cols="12" md="11">
                <BaseInput :outlined="true"  :label="$t('cost_center')" v-model="selectedCostCenterName2" readonly @click="openCostCenter('tab2')"  ></BaseInput>
              </v-col>
              <v-col cols="12" md="1">
                <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet2('cost_center')"  />
              </v-col>
            </v-row>
          </v-col>
          <v-col cols="12" lg="3" class="px-1 py-1">
            <BaseDatePicker :outlined="true"  month default v-model="selectedMonth2"   :label="$t('month')"  class="px-0"></BaseDatePicker>
          </v-col>
        </v-row>

        <BaseGridView ref='idGrid2' 
          :headertype="1" :header="header2"
          :editable="true"  :height="limitHeight"
          @cellClick="openGridDialog"
        ></BaseGridView>
      </BaseTab>
    </BaseTabs>

    <cost-center-dialog  ref='costcenterdialog' :companyPK="selectedCompany" @returnData='callbackGridDialog'></cost-center-dialog>
    <cost-center-dialog  ref='costcenterdialog2' :companyPK="selectedCostCompany" @returnData='onSelectCostCenter'></cost-center-dialog>
  </v-container>
</template>

<script>
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter_biz.vue';
import CostCenter from '@/components/dialog/CostCenterDialog';
export default {
    layout: 'default',
    middleware: 'user',

    components: {
      'hr-basic-filter-biz': HRBasicFilter,
      'cost-center-dialog' : CostCenter
    },

    data: () => ({
      selectedCompany: null,
      selectedCostCompany:null,
      selectedBizPLace:[],
      selectedBizPLace2:[],

      header1:[],
      header2:[],
      button1:[ 'search','save'],
      button2:[ 'search','save'],
      lstOrg:[],
      lstOrg2:[],
      //wgList:[],
      payTypeList:[],
      bankTypeList:[],
      bankBranchList:[],

      costgroupList:[],
      costgroupList2:[],
      costkindList:[],
      costkindList2:[],
      posTypeList:[],
      posTypeList2:[],
      p_search1: null,
      workingDataRow:null,
      selectedTab:null,

      selectedCostgroup:'',
      selectedCostgroup2:'',
      selectedCostkind:'',
      selectedCostkind2:'',
      selectedCostCenter:'',
      selectedCostCenter2:'',
      selectedCostCenterName:'',
      selectedCostCenterName2:'',
      selectedMonth:null,
      selectedMonth2:null,

      dso: {
        type: 'grid',
        selpro: 'HR_SEL_1010100_EMP_COST_MAN_BIZ',
        updpro: 'HR_UPD_1010100_EMP_COST_MAN_BIZ',
        elname:[
          "_rowstatus", "THR_EMP_PK", "COST_GROUP", "COST_KIND", "TAC_ABPL_PK"
        ],
      },

      dsoApply: {
        type: 'process',
        updpro: 'HR_PRO_1010100_APPLY_SALARY_BIZ',
      },

      dsoCheck: {
        type: 'grid',
        selpro: 'HR_SEL_1010100_COST_CHECK_BIZ',
        updpro: 'HR_UPD_1010100_COST_CHECK_BIZ',
        elname:[
          "_rowstatus", "THR_EMP_PK", "COST_GROUP", "COST_KIND", "TAC_ABPL_PK", "WORK_MON"
        ],
      }

    }),

    computed:
    {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 350 },
    },

    created() {
      this.prepareCommonData();
    },


    methods:{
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

      async orgchanged2(org_pk, org) {
        if (this.selectedCompany2 != org["TCO_COMPANY_PK"]) {
            this.selectedCompany2 = org["TCO_COMPANY_PK"];
            await this.getDynamicData2();
            await this.createHeader2();
            this.$refs.idGrid2.Clear();
        }
      },

      async bizchanged2(biz) {
        this.selectedBizPLace2 = [...biz];
        
        try {
          await this.getDynamicData2();
          await this.createHeader2();
          this.$refs.idGrid2.Clear();
        } catch {}
      },

      async prepareCommonData() {
        this.lstOrg = await this._getOrgByUser(this.user.PK);
      },

      async getDynamicData() {
        //this.wgList =  await this._getWorkGroup(this.selectedCompany);
        let parentCodes = ["HR0023", "HR0020", "HR0116", "HR0092", "HR0093", 'HR0008'];
        let listCommonCode = await this._getHRCode2(parentCodes, this.selectedCompany, false, this.selectedBizPLace ? this.selectedBizPLace.join(',') : '');

        this.payTypeList = listCommonCode[0];
        this.bankTypeList = listCommonCode[1];

        this.bankBranchList =listCommonCode[2];
        this.costgroupList = listCommonCode[3];
        this.costkindList = listCommonCode[4];
        this.posTypeList = listCommonCode[5];
      },

      async getDynamicData2() {
        //this.wgList =  await this._getWorkGroup(this.selectedCompany);
        let parentCodes = ["HR0023", "HR0020", "HR0116", "HR0092", "HR0093", 'HR0008'];
        let listCommonCode = await this._getHRCode2(parentCodes, this.selectedCompany, false, this.selectedBizPLace ? this.selectedBizPLace.join(',') : '');

        this.costgroupList2 = listCommonCode[3];
        this.costkindList2 = listCommonCode[4];
        this.posTypeList2 = listCommonCode[5];
      },

      async createHeader(){ 
        this.header1 = [
          { title: ("tco_org_pk"     ) , field:"TCO_ORG_PK"       , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width: 200, fixed:true},
          // { title: ("thr_wg_pk"      ) , field:"THR_WG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.wgList}},
          { title: ("emp_id"         ) , field:"EMP_ID"           , editable: false  , type: "", fixed:true},
          { title: ("full_name"      ) , field:"FULL_NAME"        , editable: false  , type: "", width: 200},
          { title: ("position"       ) , field:"POS_TYPE"         , editable: false , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.posTypeList}},
          { title: ("cost_group"     ) , field:"COST_GROUP"       , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.costgroupList}},
          { title: ("cost_kind"      ) , field:"COST_KIND"        , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.costkindList}},
          { title: ("cost_center"    ) , field:"TAC_ABPL_CD"      , editable: true  , type: "", width: 200},
          { title: ("tac_abpl_pk"    ) , field:"TAC_ABPL_PK"      , editable: true  , type: "", visible: false},
          { title: ("pay_type"       ) , field:"PAY_TYPE"         , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.payTypeList}},
          { title: ("bank_type"      ) , field:"BANK_TYPE"        , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.bankTypeList}},
          { title: ("bank_branch"    ) , field:"BANK_BRANCH"      , editable: false  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.bankBranchList}},
          { title: ("account"        ) , field:"ACCOUNT"          , editable: false  , type: ""},
          { title: ("pit_tax_no"     ) , field:"PIT_TAX_NO"       , editable: false  , type: ""},  
        ];
      },

      async createHeader2(){ 
        this.header2 = [
          { title: ("cost_group"     ) , field:"COST_GROUP"       , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.costgroupList2}},
          { title: ("cost_center"    ) , field:"TAC_ABPL_CD"      , editable: true  , type: "", width: 200},
          { title: ("tac_abpl_pk"    ) , field:"TAC_ABPL_PK"      , editable: true  , type: "", visible: false},
          { title: ("cost_kind"      ) , field:"COST_KIND"        , editable: true  , type: "list", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.costkindList2}},
          { title: ("tco_org_pk"     ) , field:"TCO_ORG_PK"       , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width: 200},
          { title: ("thr_wg_pk"      ) , field:"THR_WG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.wgList2}},
          { title: ("emp_id"         ) , field:"EMP_ID"           , editable: false  , type: ""},
          { title: ("full_name"      ) , field:"FULL_NAME"        , editable: false  , type: "", width: 200},
          { title: ("position"       ) , field:"POS_TYPE"         , editable: false  , type: "", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstPosType2}},
        ];

        const dso = {
          type: 'process',
          updpro: 'HR_SEL_1010100_SAL_COL',
          para: null
        }

        const result = await this._dsoCall(dso,'update',false);
        if(result) {
          result.forEach( x =>  {
              let idx = this.header2.findIndex(qq => qq["field"] == x["COL"].toUpperCase());
              if(idx< 0)
                this.header2.push(  { title: (x["COL"].toLowerCase()) , field: x["COL"].toUpperCase() , editable: false  , type: "number"} );
          })
        }
      },

      openGridDialog(data){
        if(data.column.datafield == 'TAC_ABPL_CD') {
          this.workingDataRow = data.rowindex;
          this.$refs.costcenterdialog.dialogIsShow = true;
        }
      },


      callbackGridDialog(data){
        let tabIdx = this.$refs.tabs.getActiveTabIndex();
        if(!!data) {
          if(tabIdx == 0) {
            this.$refs.idGrid.onSet("TAC_ABPL_CD", data.NAME, true, this.workingDataRow);
            this.$refs.idGrid.onSet("TAC_ABPL_PK", data.PK, true, this.workingDataRow);
            
          } else {
            this.$refs.idGrid2.onSet("TAC_ABPL_CD", data.NAME, true, this.workingDataRow);
            this.$refs.idGrid2.onSet("TAC_ABPL_PK", data.PK, true, this.workingDataRow);
          }
          
        }
      },

      openCostCenter(target){
        this.selectedTab = target;
        if(target == "tab1") this.selectedCostCompany = this.selectedCompany;
        if(target == "tab2") this.selectedCostCompany = this.selectedCompany2;

        this.$refs.costcenterdialog2.dialogIsShow = true;
      },

      onSelectCostCenter(data){
        if(this.selectedTab === "tab1") {
          this.selectedCostCenter = data.PK ?  data.PK + "" : "";
          this.selectedCostCenterName = data.CODE;
        } else if (this.selectedTab === "tab2") {
          this.selectedCostCenter2 = data.PK ?  data.PK + "" : "";
          this.selectedCostCenterName2 = data.CODE;
        }
      },

      onSet(column){
        let setValue = null;
        let col = column.toUpperCase();
        
        switch(column) {
          case "cost_group": {
            setValue = this.selectedCostgroup;
            break;
          }
          case "cost_kind": {
            setValue = this.selectedCostkind;
            break;
          }
          case "cost_center": {
            setValue = this.selectedCostCenter;
            col="TAC_ABPL_PK";

            this.$refs.idGrid.onSet("TAC_ABPL_CD", this.selectedCostCenterName);
            break;
          }
        }
        
        this.$refs.idGrid.onSet(col, setValue);
      },

      onSet2(column){
        let setValue = null;
        let col = column.toUpperCase();
        
        switch(column) {
          case "cost_group": {
            setValue = this.selectedCostgroup2;
            break;
          }
          case "cost_kind": {
            setValue = this.selectedCostkind2;
            break;
          }
          case "cost_center": {
            setValue = this.selectedCostCenter2;
            col="TAC_ABPL_PK";

            this.$refs.idGrid2.onSet("TAC_ABPL_CD", this.selectedCostCenterName2);
            break;
          }
        }
        
        this.$refs.idGrid2.onSet(col, setValue);
      },

      getParameters(p_search){
        let pa = p_search;
        pa.push( this.selectedCostgroup.trim() !="" ? this.selectedCostgroup:'ALL' );
        pa.push( this.selectedCostkind.trim() !=""? this.selectedCostkind : 'ALL' );
        pa.push( this.selectedCostCenter.trim() !="" ? this.selectedCostCenter : 'ALL');
        this.p_search1 = [...pa];

        return pa;
      },

      getParameters2(p_search){
        let pa = p_search;
        pa.push( this.selectedCostgroup2.trim() !="" ? this.selectedCostgroup2:'ALL' );
        pa.push( this.selectedCostkind2.trim() !=""? this.selectedCostkind2 : 'ALL' );
        pa.push( this.selectedCostCenter2.trim() !="" ? this.selectedCostCenter2 : 'ALL');
        pa.push(this.selectedMonth2);

        return pa;
      },

      onSearch(p_search) {
        this.dso.para = this.getParameters(p_search)
        this.$refs.idGrid.onSearch(this.dso);
      },

      async onSave(p_search) {
        this.dso.para = this.getParameters(p_search)
        this.$refs.idGrid.onSave(this.dso);
      },

      async onApply(){
        let pa = [...this.p_search1];
        pa.push(this.selectedMonth);
        this.dsoApply.para = pa;

        const result = await this._dsoCall(this.dsoApply,'update',true);
        if(result) {
          this.dso.para = [...this.p_search1];
          await this.$refs.idGrid.onSearch(this.dso);
        }
      },

      onSearch2(p_search) {
        this.dsoCheck.para = this.getParameters2(p_search);
        this.$refs.idGrid2.onSearch(this.dsoCheck);
      },

      async onSave2(p_search) {
        this.dsoCheck.para = this.getParameters2(p_search);
        this.$refs.idGrid2.onSave(this.dsoCheck);
      },

    },

}
</script>