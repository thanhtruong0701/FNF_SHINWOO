<template>
  <v-container fluid class="px-0 pt-0 font-weight-bold">
    
    <BaseTabs ref="tabs">
        <BaseTab :name="$t('management')" :eager="false">
            <v-row align="center" class="px-2">
                <hr-basic-filter   :buttons="button1"   @onsearch="onSearch" @onsave="onSave"  @orgchanged="orgchanged"></hr-basic-filter>
            </v-row>


            <v-row align="center" class="px-2 py-2" no-gutters>
                <v-col cols="12" lg="3" class="pr-2">
                  <v-row no-gutters>
                    <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('cost_group')" :lstData="costgroupList" v-model="selectedCostgroup" > </BaseSelect>
                    <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet('cost_group')"  />
                  </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-1">
                  <v-row no-gutters>
                    <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('cost_kind')" :lstData="costkindList" v-model="selectedCostkind" > </BaseSelect>
                    <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet('cost_kind')"  />
                  </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-1">
                  <v-row no-gutters>
                    <table width="100%" cellspacing="0" cellspading="0" >
                      <tr>
                        <td><BaseInput :outlined="true"  :label="$t('cost_center')" v-model="selectedCostCenterName" readonly @click='openCostCenter'  ></BaseInput></td>
                        <td width="25px"><BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet('cost_center')"  /></td>
                      </tr>
                    </table>
                  </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-1" >
                  <v-row  no-gutters>
                      <v-col cols="12" lg="12">
                        <table width="100%" cellspacing="0" cellspading="0" >
                          <tr>
                            <td><BaseDatePicker :outlined="true"  month default v-model="selectedMonth"   :label="$t('month')"  class="px-0"></BaseDatePicker></td>
                            <td width="25px"><BaseButton btn_type="icon" icon_type="approve" :btn_text="$t('apply')" @onclick="onProcessConfirm('apply')"  /></td>
                          </tr>
                        </table>
                      </v-col>
                  </v-row>
                </v-col>
            </v-row>

            <BaseGridView ref='idGrid' :headertype="1"
                :editable="true" :multiselect='true'
                :height="limitHeight - 45 "
                :header="header1"
                @cellClick="openGridDialog"
            ></BaseGridView>
        
        </BaseTab>
        <BaseTab :name="$t('check')" :eager="false">
            <v-row align="center" class="px-2">
                <hr-basic-filter   :buttons="button2"   @onsearch="onSearch2" @onsave="onSave2" @orgchanged="orgchanged2" @nationchanged="nationchanged2" ></hr-basic-filter>
            </v-row>


            <v-row align="center" class="px-2 py-2" no-gutters>
                <v-col cols="12" lg="3" class="pr-2">
                <v-row no-gutters>
                  <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('cost_group')" :lstData="costgroupList2" v-model="selectedCostgroup2" > </BaseSelect>
                  <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet2('cost_group')"  />
                </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-1">
                <v-row no-gutters>
                  <BaseSelect :outlined="true"   item-value="CODE" item-text="NAME" :label="$t('cost_kind')" :lstData="costkindList2" v-model="selectedCostkind2" > </BaseSelect>
                  <BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet2('cost_kind')"  />
                </v-row>
                </v-col>

                <v-col cols="12" lg="3" class="px-1">
                <v-row no-gutters>
                  <table width="100%" cellspacing="0" cellspading="0" >
                    <tr>
                      <td><BaseInput :outlined="true"  :label="$t('cost_center')" v-model="selectedCostCenterName2" readonly @click='openCostCenter'  ></BaseInput></td>
                      <td width="25px"><BaseButton btn_type="icon" icon_type="set" :btn_text="$t('set')" @onclick="onSet2('cost_center')"  /></td>
                    </tr>
                  </table>
                </v-row>
                </v-col>

                <v-col cols="12" lg="3" >
                <v-row  no-gutters>
                    <v-col cols="12" lg="12">
                      <BaseDatePicker :outlined="true"  month default v-model="selectedMonth2"   :label="$t('month')"  class="px-0"></BaseDatePicker>
                    </v-col>
                </v-row>
                </v-col>
            </v-row>

            <BaseGridView ref='idGrid2' :headertype="1"
                :editable="true" :multiselect='true'
                :height="limitHeight - 45 "
                :header="header2"
                @cellClick="openGridDialog"
            ></BaseGridView>
        
        </BaseTab>
    </BaseTabs>
    <cost-center-dialog  ref='costcenterdialog' :companyPK="selectedCostCompGrid" @returnData='callbackGridDialog'></cost-center-dialog>

    <cost-center-dialog  ref='costcenterdialog2' :companyPK="selectedCostComp" @returnData='onSelectCostCenter'></cost-center-dialog>
  </v-container>  
</template>






<script>


  import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
  import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
  import DatePicker from '@/components/control/DatePicker';
  import CostCenter from '@/components/dialog/CostCenterDialog';
  import Swal from 'sweetalert2/dist/sweetalert2.js'
  import 'sweetalert2/src/sweetalert2.scss'
  export default {
    layout: 'default',
    middleware: 'user',

    components: {
      'hr-grid': HRBasicGrid,
      'hr-basic-filter': HRBasicFilter,
      'date-picker': DatePicker,
      'cost-center-dialog' : CostCenter
    },

    data: () => ({
      actionProcess:'',
      selectedCompany: null,
      selectedCompany2: null,
      selectedCostComp: null,
      selectedCostCompGrid:null,
      lstOrg:[],
      wgList:[],
      wgList2:[],

      payTypeList:[],
      bankTypeList:[],
      bankBranchList:[],
      costgroupList:[],
      costkindList:[],
      lstPosType:[],
      workingDataRow:null,
      lstPosType2:[],
      costgroupList2:[],
      costkindList2:[],     



      header1:[],
      header2:[],
      filterDatas:[],
      p_search1: null,
      p_search2: null,


      selectedTab: "tab1",
      selectedCostgroup:'',
      selectedCostkind:'',
      selectedCostCenter:'',
      selectedCostCenterName:'',
      selectedMonth:null,

      selectedCostgroup2:'',
      selectedCostkind2:'',
      selectedCostCenter2:'',
      selectedCostCenterName2:'',
      selectedMonth2:null,

      button1:[ 'search','save'],
      button2:[ 'search','save'],

    }),

  

    created() {
      this.createHeader();
    },



    computed:
    {
      user: function () {
        return this.$store.getters["auth/user"];
      },
      limitHeight() { return this.windowHeight - 260 },

      setColumnList() {
        return [
          { CODE: 'CREATE_NEW', NAME: this.$t('create_new') },
        ]
      },
    },

   
    methods: {

      async prepareCommonData() {
        this.lstOrg = await this._getOrgByUser(this.user.PK);
      },

      async orgchanged(org_pk, org){
        if( this.selectedCompany != org["TCO_COMPANY_PK"] ) {
          this.selectedCompany = org["TCO_COMPANY_PK"];

          this.wgList =  await this._getWorkGroup(this.selectedCompany);

          let parentCodes = ["HR0023", "HR0020", "HR0116", "HR0092", "HR0093", 'HR0008'];
          let listCommonCode = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK);

          this.payTypeList = listCommonCode[0];
          this.bankTypeList = listCommonCode[1];

          this.bankBranchList =listCommonCode[2];
          this.costgroupList = listCommonCode[3];
          this.costkindList = listCommonCode[4];
          this.lstPosType = listCommonCode[5];

          this.header1 = [
            { title: ("tco_org_pk"     ) , field:"TCO_ORG_PK"       , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.lstOrg}, width: 200},
            { title: ("thr_wg_pk"      ) , field:"THR_WG_PK"        , editable: false  , type: "list", datasource: { KEY: 'PK', VALUE:'TEXT', data: this.wgList}},
            { title: ("emp_id"         ) , field:"EMP_ID"           , editable: false  , type: ""},
            { title: ("full_name"      ) , field:"FULL_NAME"        , editable: false  , type: "", width: 200},
            { title: ("position"       ) , field:"POS_TYPE"         , editable: false  , type: "", datasource: { KEY: 'CODE', VALUE:'NAME', data: this.lstPosType}},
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


          this.$refs.idGrid.Clear();
        }
      },  

      async orgchanged2(org_pk, org){
        if( this.selectedCompany2 != org["TCO_COMPANY_PK"] ) {
          this.selectedCompany2 = org["TCO_COMPANY_PK"];

          this.wgList2 =  await this._getWorkGroup(this.selectedCompany2);

          let parentCodes = ["HR0023", "HR0020", "HR0116", "HR0092", "HR0093", 'HR0008'];
          let listCommonCode = await this._getCommonCode2(parentCodes, this.user.TCO_COMPANY_PK);

          this.bankBranchList =listCommonCode[2];
          this.costgroupList2 = listCommonCode[3];
          this.costkindList2 = listCommonCode[4];
          this.lstPosType2 = listCommonCode[5];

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


          // const dso = {
          //   type: 'process',
          //   updpro: 'HR_SEL_1010100_SAL_COL',
          //   para: pa,
          // }

          // const result = await this._dsoCall(dso,'update',false);
          // if(result) {
          //   result.forEach( x =>  {
          //       let idx = this.header2.findIndex(qq => qq["field"] == x["COL"].toUpperCase());
          //       if(idx< 0)
          //         this.header2.push(  { title: (x["COL"].toLowerCase()) , field: x["COL"].toUpperCase() , editable: false  , type: "number"} );
          //   })
          // }
          
       
          this.$refs.idGrid2.Clear();
        }
      },  

      async nationchanged2(p_params) {
          let pa = [...p_params];
          //console.log(pa);
          const dso = {
            type: 'process',
            updpro: 'HR_SEL_1010100_SAL_COL',
            para: [...pa],
          }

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

          const result = await this._dsoCall(dso,'update',false);

          if(result) {
            result.forEach( x =>  {
                let idx = this.header2.findIndex(qq => qq["field"] == x["COL"].toUpperCase());
                if(idx< 0)
                  this.header2.push(  { title: (x["COL"].toLowerCase()) , field: x["COL"].toUpperCase() , editable: false  , type: "number"} );
            })
          }

          
          this.$refs.idGrid2.Clear();
      },

      async createHeader() {
        await this.prepareCommonData();
      },

      async getSalaryViewDynamic() {

      },


      openGridDialog(data){
        if(data.column.datafield == 'TAC_ABPL_CD') {
          let tabIdx = this.$refs.tabs.getActiveTabIndex();
          if(tabIdx == 0) {
            this.selectedCostCompGrid = this.selectedCompany + 0;
          } else if (tabIdx == 1) {
            this.selectedCostCompGrid = this.selectedCompany2 + 0;
          }
          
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


      openCostCenter(){
        let tabIdx = this.$refs.tabs.getActiveTabIndex();
        if(tabIdx == 0) {
          this.selectedCostComp = this.selectedCompany + 0;
        } else if (tabIdx == 1) {
          this.selectedCostComp = this.selectedCompany2 + 0;
        }

        this.$refs.costcenterdialog2.dialogIsShow = true;
      },

      onSelectCostCenter(data){
        let tabIdx = this.$refs.tabs.getActiveTabIndex();

        if(tabIdx == 0) {
          this.selectedCostCenter = data.PK ?  data.PK + "" : "";
          this.selectedCostCenterName = data.CODE;
        } else if (tabIdx == 1) {
          this.selectedCostCenter2 = data.PK ?  data.PK + "" : "";
          this.selectedCostCenterName2 = data.CODE;
        }
      },


      async onProcessConfirm(action) {

        this.actionProcess = action;

        let promise = Swal.fire({
          icon: 'question',
          title: this.$t('do_you_want_to' + '_' + action.toLowerCase()),
          showCancelButton: true,
          confirmButtonText: this.$t("yes"),
          cancelButtonText: this.$t("no")
        }).then((result) => {
          if (result.isConfirmed) {
            this.onProcess();
          }
        });

        await promise;
      },

      onProcess() {
        if (this.actionProcess === "apply") {
          this.onApply();
        }
      },

      //===========tab1==========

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

      async onApply(){
        let pa = [...this.p_search1];
        pa.push(this.selectedMonth);
        const dso = {
          type: 'process',
          updpro: 'HR_PRO_1010100_APPLY_SALARY',
          para: pa
        }

        const result = await this._dsoCall(dso,'update',true);
        if(result) {
           this.onSearch(this.p_search1, null, true);
        }
      },


      onSearch(p_search, objSearch,fromApply = false) {
        let pa = [...p_search];
        if(!fromApply) {
          pa.push( this.selectedCostgroup.trim() !="" ? this.selectedCostgroup:'ALL' );
          pa.push( this.selectedCostkind.trim() !=""? this.selectedCostkind : 'ALL' );
          pa.push( this.selectedCostCenter.trim() !="" ? this.selectedCostCenter : 'ALL');
        }
        this.p_search1 = [...pa];
        const dso = {
          type: 'grid',
          selpro: 'HR_SEL_1010100_EMP_COST_MAN',
          para: pa
        }

        this.$refs.idGrid.onSearch(dso);
      },


      async onSave(p_search) {
        let pa = p_search;

        pa.push( this.selectedCostgroup.trim() !="" ? this.selectedCostgroup:'ALL' );
        pa.push( this.selectedCostkind.trim() !=""? this.selectedCostkind : 'ALL' );
        pa.push( this.selectedCostCenter.trim() !="" ? this.selectedCostCenter : 'ALL');
        this.p_search1 = [...pa];
        const dso = {
          type: 'grid',
          selpro: 'HR_SEL_1010100_EMP_COST_MAN',
          updpro: 'HR_UPD_1010100_EMP_COST_MAN',
          para: pa,
          elname:[
            "_rowstatus", "THR_EMP_PK", "COST_GROUP", "COST_KIND", "TAC_ABPL_PK"
          ],
        }

        this.$refs.idGrid.onSave(dso);

      },

      //===========end-tab1==========



      //===========tab2==========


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

      onSearch2(p_search) {
        let pa = p_search;

        pa.push( this.selectedCostgroup2.trim() !="" ? this.selectedCostgroup2:'ALL' );
        pa.push( this.selectedCostkind2.trim() !=""? this.selectedCostkind2 : 'ALL' );
        pa.push( this.selectedCostCenter2.trim() !="" ? this.selectedCostCenter2 : 'ALL');
        pa.push(this.selectedMonth2);
        this.p_search2 = [...pa];

        const dso = {
          type: 'grid',
          selpro: 'HR_SEL_1010100_COST_CHECK',
          para: pa
        }

        this.$refs.idGrid2.onSearch(dso);
      },

      async onSave2(p_search) {
        let pa = p_search;

        pa.push( this.selectedCostgroup2.trim() !="" ? this.selectedCostgroup2:'ALL' );
        pa.push( this.selectedCostkind2.trim() !=""? this.selectedCostkind2 : 'ALL' );
        pa.push( this.selectedCostCenter2.trim() !="" ? this.selectedCostCenter2 : 'ALL');
        pa.push(this.selectedMonth2);
        this.p_search2 = [...pa];

        const dso = {
          type: 'grid',
          selpro: 'HR_SEL_1010100_COST_CHECK',
          updpro: 'HR_UPD_1010100_COST_CHECK',
          para: pa,
          elname:[
            "_rowstatus", "THR_EMP_PK", "COST_GROUP", "COST_KIND", "TAC_ABPL_PK", "WORK_MON"
          ],
        }

        this.$refs.idGrid2.onSave(dso);

      },


      //===========end-tab2==========

    }
  }
</script>
