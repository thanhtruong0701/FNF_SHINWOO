<!--===[B][template]============================================================ [B][template] =========================================================[B][template]===-->
<template>
<v-container fluid class="pa-0" v-resize="onResize">
    <!--===[B][layout]===-->
    <v-row no-gutters>
      <v-col cols="5">
        <!-- Search Panel -->
        <v-row justify="center">
          <v-col cols="12">
            <v-card outlined tile>
              <v-container fluid class="pb-0">
                <v-row dense align="center" justify="space-between">
                  <v-col md="6" sm="6" cols="12">
                    <BaseInput :label="$t('company_name')" v-model="txtCompanyName" ></BaseInput>
                  </v-col>
                  <v-col md="6" sm="6" cols="12">
                    <div class="d-flex justify-end">
                      <!-- Copy -->
                      <BaseButton
                        icon_type="search"
                        :btn_text="$t('search')"
                        @onclick="onSearch"
                      />
                    </div>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>
        <!-- Data Table -->
        <v-row justify="center">
          <v-col cols="12" class="py-0">
            <v-card outlined tile v-resize="onResize">
              <BaseGridView
                column-resizing-mode="widget"
                ref="gridMaster"
                :auto_load="false"
                select_mode="Single"
                :max_height="limitHeight"
                @cellClick="onCellClickMaster"
                :header="[
                  {
                    dataField: 'NO',
                    caption: $t('stt'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'PARTNER_ID',
                    caption: this.$t('partner_id'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'PARTNER_NAME',
                    caption: this.$t('partner_name'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'PARTNER_LNAME',
                    caption: this.$t('partner_lname'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'TAX_CODE',
                    caption: this.$t('tax_code'),
                    allowEditing: false,
                    width:200
                  },
                ]"
                sel_procedure="AC_SEL_6097130_1"
                :filter_paras="[
                  this.txtCompanyName
                ]"
                :update_paras="[]"
              />
            </v-card>
          </v-col>
        </v-row>
      </v-col>
      <v-col cols="7">
        <v-row justify="center">
          <v-col cols="12">
            <v-card outlined tile>
              <v-container fluid class="pb-0">
                <v-row dense align="center" justify="space-between">
                  <v-col sm="3" cols="12">
                  </v-col>
                  <v-col sm="3" cols="12">
                  </v-col>
                  <v-col sm="6" cols="12">
                    <div class="d-flex justify-end">
                      <!-- Add -->
                      <BaseButton
                        icon_type="add_new"
                        :btn_text="$t('btn_add')"
                        @onclick="addNewDetails()"
                      />

                      <!-- Save -->
                      <BaseButton
                        icon_type="save"
                        :btn_text="$t('save')"
                        @onclick="saveMasterDetails()"
                      />

                      <!-- Delete -->
                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete')"
                        @onclick="deleteMasterDetails()"
                      />
                    </div>
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>
        <v-row justify="center">
          <v-col cols="12" class="py-0">
            <v-card outlined tile v-resize="onResize">
              <BaseGridView
                column-resizing-mode="widget"
                ref="gridDetails"
                :auto_load="false"
                select_mode="Single"
                :max_height="limitHeight"
                @cellDblClick="onCellDblClickDetails"
                @cellClick="onCellClickDetails"
                @selection-changed="selectionChanged"
                :filterRow="true"
                :header="[
                 {
                    dataField: 'NO',
                    caption: $t('stt'),
                    allowEditing: true,
                  },
                  {
                    dataField: 'BANK_ID',
                    caption: this.$t('bank_id'),
                    allowEditing: true,
                    width:100
                  },
                  {
                    dataField: 'BANK_NAME',
                    caption: this.$t('bank_name'),
                    allowEditing: true,
                    width:200
                  },
                  {
                    dataField: 'CURRENCY',
                    caption: this.$t('trans_currency'),
                    allowEditing: true,
                    width:200,
                    lookup: { 
                          dataSource: this.currencyList, 
                          displayExpr:'NAME', 
                          valueExpr: 'CODE' 
                      },
                    
                  },
                  {
                    dataField: 'BANK_ACC',
                    caption: this.$t('bank_acc'),
                    allowEditing: true,
                    width:400
                  }
                ]"
                sel_procedure="AC_SEL_6097130_2"
                :filter_paras="[
                  this.txtCompanyId
                ]"
                upd_procedure="AC_UPD_6097130_3" 
                :update_paras="[
                  'PK',
                  'TES_WB_USER_PK',
                  'BANK_PK',
                  'BANK_ID',
                  'BANK_NAME',
                  'CURRENCY',
                  'BANK_ACC'
                ]"
              />
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
    <!--===[E][layout]===-->
    <!--===[B][include component tag]===-->
    <GwLoading :visible="gwLoading" />
    <bank-dialog ref="bankDialog"  @returnBankInfo="returnBankInfo" :multiSelectMode="true"></bank-dialog>
    <!--===[E][include component tag]===-->
</v-container>
</template>

<!--===[E][template]============================================================ [E][template] =========================================================[E][template]===-->
<!--===[B][script]============================================================== [B][script] ===========================================================[B][script]===-->
<script>
/*===[B][import components address]==================*/ 
/*===[E][import components address]==================*/
export default {
    /*===[B][components]===================*/
    components: { 
      "bank-dialog": () => import("@/components/dialog/BankGVASDialog")
    },
    /*===[B][data]=========================*/
    data: () =>
        ({ 
            gwLoading: false,
            companyList:[],
            txtCompanyName:"",
            txtCompanyId:"",
            currencyList :[]

            

        }),
    /*===[B][created]======================*/
    async created() {
      this.getCodeCommon();
    },
    /*===[B][watch]========================*/
    watch: {},
    /*===[B][computed]======================*/
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        initHeight() {
            return this._calculateHeight(this.formContainerHeight, 65);
        },
        limitHeight(){
          return this.windowHeight - 180;
        }
        

    },
    /*===[B][mounted]======================*/
    mounted() {},
    /*===[B][methods]======================*/
    methods: {
        /*===[B][event click]==============*/ 
       async getCodeCommon(){
          const commoncode = await this._getCommonCode3(
                [   
                    "ACAB0110"
                ],
                this.selCompany
            );
            this.currencyList = commoncode[0];
        },
        onChangeCompany(){

        },
        onSearch(){
            this.$refs.gridMaster.loadData();
        },
        async onCellClickMaster(data){
          console.log(data);
          await this._clearCache("N");
          this.txtCompanyId = data.data.TES_WB_USER_PK;
          this.$refs.gridDetails.loadData();
          
        },
        addNewDetails(){
          this.$refs.bankDialog.dialogIsShow = true;
        },
        onCellDblClickDetails(){

        },
        onCellClickDetails(){

        },
        selectionChanged(){

        },
        returnBankInfo(item){
          // console.log(item);
          for (let i = 0; i < item.length; i++) {
                this.$refs.gridDetails.addRowStruct({
                  TES_WB_BANK_ACC_PK: "",
                  TES_WB_USER_PK : this.txtCompanyId,
                  BANK_PK : item[i].BANK_PK,
                  BANK_ID : item[i].BANK_ID,
                  BANK_NAME : item[i].BANK_NAME,
                  BANK_ACC : ""
                });
              }
          
        },
        saveMasterDetails(){
          for(let i = 0; i< this.$refs.gridDetails.getDataSource().length; i++)
          {
            if(this.$refs.gridDetails.getDataSource()[i].BANK_ACC == "")
            {
              this.showNotification( "warning",  "notification",  this.$t( "bank_acc_is_not_null") );
              return;
            }
          }
          this.$refs.gridDetails.saveData();
        },
        deleteMasterDetails(){
          this.$refs.gridDetails.deleteRows();
        }
    }
};
</script>
<!--===[E][script]============================================================== [E][script] ===========================================================[E][script]===-->
<!--=================================================================
[Form info: 6097130 Bank Account Management]
[create][vng-154/dvg 2023.02.15 
*********************Modify info********************** 

****************************************************** 
=====================================================================-->
