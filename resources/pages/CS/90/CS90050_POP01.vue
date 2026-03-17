<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="send_delete_by_pallete" max-width="1500" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('send_delete_by_pallete') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>   
            <v-card class="pa-2 pt-0" v-show="true">
                <v-row class="pt-0" align="center" justify="space-between">
                  <v-col md="4" class="pt-3">
                    <BaseSelect
                      :label="$t('company')"
                      v-model="modelMaster.TCO_COMPANY_PK"
                      :lstData="lstCompany"
                      item-text="TEXT"
                      item-value="PK"
                    />
                  </v-col>
                  <v-col md="2" class="pt-3">
                    <BaseSelect
                      :label="$t('biz_center')"
                      v-model="modelMaster.TCO_BUSPLACE_PK"
                      :lstData="lstBiz2"
                      item-text="TEXT"
                      item-value="PK"
                    />
                  </v-col>
                  <v-col md="1" class="pt-3"  align="center">                                                                          
                  </v-col> 
                 
                  <v-col md="5" class="pt-3" align="right" justify="space-between">
                    <v-row justify="end" class="mr-1">
                      <BaseButton
                        icon_type="add_new"
                        :btn_text="$t('new')"
                        @onclick="detailAddNew"
                      />
                      <BaseButton
                        icon_type="save"
                        :btn_text="$t('save')"
                        @onclick="detailSave"
                        :disabled="modelMaster.STATUS == 3"
                      />
                                        
                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete')"
                        @onclick="detailDelete"
                        :disabled="modelMaster.STATUS == 3"
                      />

                      <BaseButton
                        icon_type="confirm"
                        :btn_text="$t('confirm_delete_inf')"
                        @onclick="detailComfirm"
                        :disabled="modelMaster.STATUS == 3"
                      />  
                      
                    </v-row>
                  </v-col>     
                </v-row>

                <v-row class="pt-0" align="center" justify="space-between">                  
                  <v-col md="2" class="pt-0">
                    <BaseInput
                      v-model="modelMaster.SLIP_MASTER_NO"
                      :label="$t('slip_no')"
                      readonly
                    >
                      <template v-slot:append>                               
                          <BaseButton icon_type="find" onlyIcon :disabled="itemsCount > 0" @onclick="onShowPop2" />
                      </template>
                    </BaseInput>  
                  </v-col>
                  <v-col md="2" class="pt-0">
                    <BaseInput
                      v-model="modelMaster.CREATE_DATE"
                      :label="$t('create_date')"
                      readonly
                    />
                  </v-col>
                                                
                  
                  <v-col md="2" class="pt-0">
                    <BaseSelect
                      :label="$t('Slip_Type')"
                      v-model="modelMaster.SLIP_TYPE"
                      :lstData="lstSlipType"
                      item-text="NAME"
                      item-value="CODE"
                      :readonly="itemsCount > 0"
                    />
                  </v-col>    
                  <v-col md="2" class="pt-0">
                    <BaseSelect
                      :label="$t('sync_yn')"
                      v-model="modelMaster.SYNC_YN"
                      :lstData="lstSyncYN"
                      item-text="NAME"
                      item-value="CODE"
                      readonly
                    />
                  </v-col>
                  <v-col md="4" class="pt-0">
                   
                  </v-col>
                </v-row>
                <v-row class="pt-0" align="center" justify="space-between">     
                  <v-col md="4" class="pt-0">
                          <v-text-field
                            v-model="modelMaster.PARTNER_NAME"
                            :label="$t('consignor')"                   
                            readonly
                            dense
                            hide-details
                            >                           
                           </v-text-field>
                  </v-col>  
                  <v-col md="8" class="pt-0">
                    <BaseInput v-model="modelMaster.DESCRIPTION" :label="$t('remark')" />
                  </v-col>
                  
                </v-row>
                <v-row v-show="selectedIndex01 == 0" class="pt-0" align="center" justify="space-between">
                        <v-col md="6" class="pt-0">
                         
                        </v-col>                              
                  <v-col md="6" class="pt-0" align="right" justify="space-between">
                    <v-row justify="end" class="mr-1">
                      <BaseButton
                        icon_type="find"
                        :btn_text="$t('new_detail')"
                        @onclick="onShowPop2"
                        :disabled="modelMaster.STATUS =='3' || !_hasValue(modelMaster.TCO_BUSPARTNER_PK)"
                      />
                      <BaseButton
                        icon_type="delete"
                        :btn_text="$t('delete_detail')"
                        @onclick="detailRowDelete"
                        :disabled="modelMaster.STATUS =='3'"
                      />
                    </v-row>
                  </v-col>    
                </v-row>
                <v-row class="px-0 py-0" align="center" justify="space-between" >
                  <v-col md="12" class="pt-0">
                    <DataGridView
                      ref="grdDetail1"
                      :header="[
                        {
                          dataField: 'SEQ',
                          caption: $t('seq'),
                          allowEditing: false,
                        },      
                        {
                          dataField: 'SLIP_MASTER_NO',
                          caption: $t('slip_no'),
                          allowEditing: false,
                        },                                                                                                                      
                        {
                          dataField: 'ITEM_CODE',
                          caption: $t('item_code'),
                          allowEditing: false,
                        },
                        {
                          dataField: 'ITEM_NAME',
                          caption: $t('item_name'),
                          allowEditing: false,
                        },
                        {
                          dataField: 'PALLET_NO',
                          caption: $t('pallet_id'),
                          allowEditing: false,
                        },                                              
                        {
                          dataField: 'NEW_PALLET_NO',
                          caption: $t('new_pallet_id'),
                          allowEditing: false,
                        }, 
                        {
                          dataField: 'WEIGHT_UNIT',
                          caption: $t('weight_unit'),
                          allowEditing: false,
                          formatFloat: f_num1,
                        },
                        {
                          dataField: 'QTY',
                          caption: $t('qty'),
                          allowEditing: false,
                          formatFloat: f_num2,
                        },
                        {
                          dataField: 'TOTAL_WEIGHT',
                          caption: $t('total_weight'),
                          allowEditing: false,
                          formatFloat: f_num3,
                        },
                        {
                          dataField: 'DESCRIPTION',
                          caption: $t('description'),
                        },
                        {
                          dataField: 'SYNC_YN',
                          caption: $t('sync_yn'),
                          allowEditing: false
                        },
                        {
                          dataField: 'SYNC_DATE',
                          caption: $t('sync_date'),
                          allowEditing: false
                        }                                                                 
                      ]"
                      :filter_paras="[modelMaster.PK]"
                      sel_procedure="CW_SEL_CS90050_POP01_2_NOCACHE"
                      upd_procedure="CW_UPD_CS90050_POP01_2"
                      :update_paras="[
                        'PK',
                        'TLG_WCS_DEL_SYNC_M_PK',
                        'SLIP_MASTER_PK',
                        'SLIP_DETAIL_PK',
                        'TLG_IT_ITEM_PK', 
                        'SEQ', 
                        'SLIP_MASTER_NO',
                        'ITEM_CODE',
                        'ITEM_NAME',
                        'WEIGHT_UNIT', 
                        'QTY', 
                        'TOTAL_WEIGHT',
                        'PALLET_NO',
                        'NEW_PALLET_NO',
                        'DESCRIPTION',
                        'SYNC_YN',
                        'SYNC_DATE'
                      ]"
                      :max_height="limitHeight"
                      @is_process="isProcessing = $event"
                      select_mode="Multiple"
                      @setDataSource="onAfterLoadGrid(1)"
                      
                    />
                  </v-col>
                </v-row>

              <Modal ref="pop2" width="1200px" :title="$t('get_slip_data')" @close="pop2Close">
                <template v-slot:header> </template>

                <template v-slot:body>
    
                          <v-row class="pt-2" align="center" justify="space-between">
                            <v-col cols="4" class="pt-0">
                              <BaseSelect
                                :label="$t('company')"
                                v-model="pop2Company"
                                :lstData="lstCompany"
                                item-text="TEXT"
                                item-value="PK"
                                readonly
                              />
                            </v-col>
                            <v-col cols="4" class="pt-0">
                              <BaseSelect
                                :label="$t('biz_center')"
                                v-model="pop2BizCenter"
                                :lstData="lstBiz2"
                                item-text="TEXT"
                                item-value="PK"
                                readonly
                              />
                            </v-col>
                            <v-col cols="4" class="pt-0">
                               <v-row justify="end" style="margin-top: 10px">
                                <BaseButton
                                  icon_type="search"
                                  :btn_text="$t('search')"
                                  @onclick="searcPop2"
                                />
                              </v-row>
                              
                            </v-col>
                          </v-row>
                          <v-row class="pt-0" align="center" justify="space-between">
                            <v-col md="2" class="pt-0" >
                              <BaseSelect
                                :label="$t('Slip_Type')"
                                v-model="pop2SlipType"
                                :lstData="lstSlipType"
                                item-text="NAME"
                                item-value="CODE"
                                :readonly="itemsCount > 0"
                              />
                            </v-col>     
                            <v-col cols="2" class="pt-0">
                              <BaseInput v-model="pop2SlipNo" :label="$t('slip_no')" 
                              :readonly="itemsCount > 0"
                              @keyPressEnter="searcPop2" 
                              />
                            </v-col>

                            <v-col cols="2" class="pt-0">
                              <BaseDatePicker
                                :label="$t('slip_date_from')"
                                v-model="pop2DateForm"
                                :readonly="itemsCount > 0"
                              />
                            </v-col>
                            <v-col cols="2" class="pt-0">
                              <BaseDatePicker
                                :label="$t('slip_date_to')"
                                v-model="pop2DateTo"
                                :readonly="itemsCount > 0"
                              />
                            </v-col>
                            <v-col cols="4" class="pt-0">  
                              <BaseInput v-model="pop2Consignor" :label="$t('consignor')" @keyPressEnter="searcPop2" />                            
                            </v-col>                            
                          </v-row>
                        
                      <v-row style="margin-top: 20px">
                            <v-col cols="12" class="pt-0">
                              <DataGridView
                                ref="grdPop2Master"
                                :header="[  
                                  {
                                    dataField: 'SLIP_TYPE',
                                    caption: $t('slip_type'),
                                    allowEditing: false,
                                  },   
                                  {
                                    dataField: 'SLIP_DATE',
                                    caption: $t('slip_date'),
                                    allowEditing: false,
                                    dataType: 'date',
                                  },                             
                                  {
                                    dataField: 'SLIP_NO',
                                    caption: $t('slip_no'),
                                    allowEditing: false,
                                  },
                                  {
                                    dataField: 'PARTNER_NAME',
                                    caption: $t('partner_name'),
                                    allowEditing: false,
                                  }
                                ]"
                                sel_procedure="CW_SEL_CS90050_POP02_1_NOCACHE"
                                :filter_paras="[
                                  pop2Company,
                                  pop2BizCenter,
                                  pop2SlipType,
                                  pop2SlipNo,
                                  pop2DateForm,
                                  pop2DateTo,
                                  pop2Consignor
                                ]"
                                :max_height="windowHeight * 0.2"
                                @cellDblClickData="pop2CellDblClickData"
                                @is_process="isProcessing = $event"
                              />
                            </v-col>
                      </v-row>
                        
                      <v-row style="margin-top: 20px">
                        <v-col cols="12" class="pt-0">
                          <DataGridView
                            ref="grdPop2Detail"
                            :header="[
                              {
                                dataField: 'SEQ',
                                caption: $t('seq'),
                                allowEditing: false,
                              },                              
                              {
                                dataField: 'ITEM_CODE',
                                caption: $t('item_code'),
                                allowEditing: false,
                              },
                              {
                                dataField: 'ITEM_NAME',
                                caption: $t('item_name'),
                                allowEditing: false,
                              },
                              {
                                dataField: 'PALLET_NO',
                                caption: $t('pallet_id'),
                                allowEditing: false,
                              },                                              
                              {
                                dataField: 'NEW_PALLET_NO',
                                caption: $t('new_pallet_id'),
                                allowEditing: false,
                              }, 
                              {
                                dataField: 'WEIGHT_UNIT',
                                caption: $t('w_count'),
                                allowEditing: false,
                                formatFloat: 1,
                                ormatFloat: f_num1,
                              },
                              {
                                dataField: 'P_COUNT',
                                caption: $t('p_count'),
                                allowEditing: false,
                                ormatFloat: f_num2,
                              },
                              {
                                dataField: 'QTY',
                                caption: $t('qty'),
                                allowEditing: false,
                                ormatFloat: f_num3,
                              }
                              
                            ]"
                            sel_procedure="CW_SEL_CS90050_POP02_2_NOCACHE"
                            :filter_paras="[pop2MasterData.MASTER_SLIP_PK, pop2SlipType]"
                            :max_height="windowHeight * 0.4"
                            select_mode="Multiple"
                            @is_process="isProcessing = $event"
                          />
                        </v-col>
                      </v-row>
                 
                </template>
              </Modal>


              <ConfirmDialog
                ref="confirmDialog"
                :dialogInfo="[$t('do_you_want_delete')]"
                @onConfirm="onDelete()"
              />

              <ConfirmDialog
                ref="confirmDialog2"
                :dialogInfo="[$t('do_you_want_confirm_this_slip')]"
                @onConfirm="onCONFIRM()"
              />
              <ConfirmDialog
                ref="confirmDialog3"
                :dialogInfo="[$t('do_you_want_cancel_this_slip')]"
                @onConfirm="onCANCEL()"
              />
              </v-card>
            </v-container>
          </v-card-text>
        </v-card>
      </v-dialog>
      <AlertDialog ref="alertDialog" />
      <confirm-dialog ref="confirmDialogAll" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  </v-container>   
</template>
<script>

import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";


export default {
  layout: "default",
  middleware: "user",
  
  components: {
    AlertDialog,
    ConfirmDialog
   
  },
  data: () => ({
    TCS_ITEM_PK: "",
    TCS_ITEM_NM: "",
    isRefresh: 0,
    dialogIsShow: false,
    selectedIndex01: 0,
    lstCompany: [],
    lstStatus: [],
    lstMoveStatus: [],

    lstSyncYN: [],
    lstSlipType: [],

    lstBiz2: [],
    modelMaster: {
      _rowstatus: "",
      STATUS: 0,
      PK: null,
      SLIP_MASTER_PK: null, 
      TCO_COMPANY_PK: null, 
      TCO_BUSPLACE_PK: null,
      SLIP_MASTER_NO: null, 
      SLIP_TYPE: null,
      CREATE_DATE: null,
      SYNC_YN: 'N',
      TCO_BUSPARTNER_PK: null,
      PARTNER_NAME: null,
      DESCRIPTION: "",
    },

    
    pop2Company: null,
    pop2BizCenter: null,
    pop2SlipNo: null,
    pop2DateForm: null,
    pop2DateTo: null,
    pop2Consignor: null,
    pop2SlipType: null,

    pop2MasterData: {
      MASTER_SLIP_PK: 0,
    },

    itemsCount: 0,
    old_mdata: {},
    objClick: "",

    f_num1: 0,
    f_num3: 0,
    f_num2: 0,
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.55;
    },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  mounted() {
    //this.loadCommentCode();
    this.lstSyncYN = [{CODE: "N", NAME: this.$t('no')}, {CODE: "Y", NAME: this.$t('yes')}];
    this.lstSlipType = [{CODE: "RI", NAME: this.$t('ri')}, {CODE: "MOV", NAME: this.$t('mov')}];
    this.f_num1 = this.cwCommonParam.CW_F_NUM1;
    this.f_num2 = this.cwCommonParam.CW_F_NUM2;
    this.f_num3 = this.cwCommonParam.CW_F_NUM3;
  },

  watch: {
    "modelMaster.TCO_COMPANY_PK"(val) {
      this.loadBizCenterMaster();
    },
    dialogIsShow(val)
   {
     if (val)
     {       
       this.isRefresh = 0;
       if (!this._hasValue(this.modelMaster.PK))
       {
         this.detailAddNew();
       }
       else
       {         
        this.$nextTick(() => {
          this.onControl();
        });   
        
       }
     }
     else
     {           
       this.modelMaster.PK = "";
       //this.$refs.grdDetail01.Clear();
       this.$emit("callBackData", this.isRefresh);
     }
   },

  },

  methods: {

    // get RI/MOV POPUP
    onShowPop2() {
      if (this.itemsCount > 0)
      {        
      }
      this.pop2SlipNo = this.modelMaster.SLIP_MASTER_NO;
      this.pop2Company = this.modelMaster.TCO_COMPANY_PK ;
      this.pop2BizCenter = this.modelMaster.TCO_BUSPLACE_PK ;  
      this.pop2SlipType = this.modelMaster.SLIP_TYPE ;

      this.$refs.pop2.show();
    },

    searcPop2() {
      this.$refs.grdPop2Master.loadData();
    },

    pop2CellDblClickData(data) {
      this.pop2MasterData = data;
      this.$refs.grdPop2Detail.loadData();
    },

    pop2Close(val) {
      
      if (val) {
        if (this.$refs.grdPop2Detail.getSelectRowsData().length > 0) {
            let self = this;
            let mesg = "";
            let count = 0;
            this.$refs.grdPop2Detail.getSelectRowsData().forEach((entry) => {
              let idx = self.$refs.grdDetail1
                .getDataSource()
                .findIndex((d) => d["SLIP_DETAIL_PK"] == entry.SLIP_DETAIL_PK);

              if (idx >= 0) {
                count = count + 1;
                mesg = mesg + " - " + entry.PALLET_NO;
              } else {
                self.$refs.grdDetail1.addRowStruct({
                  PK: "",
                  TLG_WCS_DEL_SYNC_M_PK: "",
                  SLIP_MASTER_PK:  entry.SLIP_MASTER_PK,
                  SLIP_DETAIL_PK:  entry.SLIP_DETAIL_PK,
                  TLG_IT_ITEM_PK: entry.TLG_IT_ITEM_PK,

                  SEQ: self.$refs.grdDetail1.getDataSource().length + 1,
                  SLIP_MASTER_NO: this.pop2MasterData.SLIP_NO,
                  ITEM_CODE: entry.ITEM_CODE,
                  ITEM_NAME: entry.ITEM_NAME,
                  WEIGHT_UNIT: entry.WEIGHT_UNIT,
                  QTY: entry.QTY,
                  TOTAL_WEIGHT: entry.TOTAL_WEIGHT,
                  PALLET_NO: entry.PALLET_NO,
                  NEW_PALLET_NO: entry.NEW_PALLET_NO,
                  DESCRIPTION: ""
                  
                });
              }
            });

            this.modelMaster.SLIP_MASTER_PK= this.pop2MasterData.MASTER_SLIP_PK ;
            this.modelMaster.SLIP_MASTER_NO= this.pop2MasterData.SLIP_NO ; 
            this.modelMaster.SLIP_TYPE= this.pop2MasterData.SLIP_TYPE ;
            this.modelMaster.TCO_BUSPARTNER_PK= this.pop2MasterData.TCO_BUSPARTNER_PK ;
            this.modelMaster.PARTNER_NAME = this.pop2MasterData.PARTNER_NAME ;

            this.itemsCount = self.$refs.grdDetail1.getDataSource().length;
            this.$refs.grdPop2Master.Clear();
            this.$refs.grdPop2Detail.Clear();

            if (count > 0) {
              this.$refs.alertDialog.showAlert(
                "warning",
                "warning",
                this.$t("can_not_add_pallet") + " : (" + count + ") " + mesg
              );
            } 
            
           
        }
      }
    },


    onAfterLoadGrid(id) {
      this.itemsCount = this.$refs.grdDetail1.getDataSource().length;
    },


    async loadCommentCode() {
      this.isProcessing = true;
      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);

      let lstCommoncode = await this._getCommonCode2(
        ["CS0004", "CS0001", "LGIN0220", "CS0014"],
        this.user.TCO_COMPANY_PK
      );

      this.lstStatus = lstCommoncode[0];
      this.lstMoveStatus = lstCommoncode[1];
      this.lstSyncYN = lstCommoncode[2];
      this.lstSlipType = lstCommoncode[3];
    },

    async loadBizCenterMaster() {
      this.isProcessing = true;
      let param = [this.modelMaster.TCO_COMPANY_PK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz2 = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    hideMasterLayoutDetail(val) {
      this.itemsCount = 0;
        this.modelMaster._rowstatus = "";
        this.modelMaster.STATUS = "0";
        this.modelMaster.PK = null;
        this.modelMaster.SLIP_MASTER_PK = null;
        this.modelMaster.SLIP_MASTER_NO = null;
        //this.modelMaster.SLIP_TYPE = "RI",
        this.modelMaster.CREATE_DATE = null;
        this.modelMaster.SYNC_YN = "N";
        this.modelMaster.TCO_BUSPARTNER_PK = "";
        this.modelMaster.PARTNER_NAME = "";
        this.modelMaster.DESCRIPTION= "";

      if (this.$refs.grdDetail1) {
        this.$refs.grdDetail1.Clear();
      }

      if (val) {
        this.masterSearch();
      }
    },

    masterUpdate() {
      this.hideMasterLayoutDetail();

      if (this.$refs.grdMaster.getSelectRowsData().length > 0) {
        let row = this.$refs.grdMaster.getSelectRowsData()[0];

        this.modelMaster.PK = row.PK;

        this.$refs.masterLayout.showDetail();

        this.$nextTick(() => {
          this.onControl();
        });
      }
    },

    masterAddNew() {
      this.hideMasterLayoutDetail();
      this.$refs.masterLayout.showDetail();
    },

    masterSearch() {
      this.$refs.grdMaster.loadData();
    },

    masterCellDblClickData(data) {
      this.masterUpdate();
    },

    async onControl(type = "select") {
      if (type == "update") {
        if (this.modelMaster.PK) {
          this.modelMaster._rowstatus = "UPDATE";
        } else {
          this.modelMaster._rowstatus = "INSERT";
        }
      }

      if (type == "delete") {
        this.modelMaster._rowstatus = "DELETE";
      }

      const dso = {
        type: "control",
        selpro: "CW_SEL_CS90050_POP01_1_NOCACHE",
        updpro: " CW_UPD_CS90050_POP01_1",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "SLIP_MASTER_PK", 
          "TCO_COMPANY_PK", 
          "TCO_BUSPLACE_PK",
          "SLIP_MASTER_NO", 
          "SLIP_TYPE",
          "TCO_BUSPARTNER_PK",
          "DESCRIPTION"          
        ],
        data: this.modelMaster,
      };
    
      //"update"
      let row = await this._dsoCall(
        dso,
        type == "select" ? "select" : "update",
        false
      );
      if (row) {
        // let oldPK =

        this.modelMaster = {
          ...row,
        };

        if (type === "select") {
          this.$refs.grdDetail1.loadData();
          this.$refs.grdDetail02.loadData();
        } else if (type === "update") {
          //update parent pk  all row
          this.isRefresh = 1;
          let newPK = this.modelMaster.PK;
          this.$refs.grdDetail1.setValueColumnIfNull(
            "TLG_WCS_DEL_SYNC_M_PK",
            newPK
          );          
          this.$refs.grdDetail1.saveData();
        } else if (type === "delete") {
          this.isRefresh = 1;
          //update status   all row
          //this.$refs.grdStorage.saveData()
          this.modelMaster.PK = "";
          this.$refs.grdDetail1.Clear();
          this.$refs.masterLayout.hideDetail();
        }
      }
    },

    detailAddNew() {
      this.hideMasterLayoutDetail();
    },
    detailSave() {
      this.onControl("update");
    },

    detailComfirm() {
      this.$refs.confirmDialog2.dialogIsShow = true;
    },

    async onCONFIRM() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS90050_INF",
        para: ["CONFIRM", this.modelMaster.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success", "success", "", 5000);
        this.isRefresh = 1;
        this.onControl();
      }
    },

    detailCancel() {
      this.$refs.confirmDialog3.dialogIsShow = true;
    },

    async onCANCEL() {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS90050_CONFIRM",
        para: ["CANCEL", this.modelMaster.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.onControl();
      }
    },

    detailDelete() {
      this.$refs.confirmDialog.dialogIsShow = true;
    },

    onDelete() {
      this.onControl("delete");
    },
   

    detailRowDelete() {
      this.$refs.grdDetail1.deleteRows();
    },
     

    
     onClickButton(obj) {
      switch (obj) {                 
                
        case "btnAgreeCF":    
          switch (this.objClick){          
            case "btnSaveDetail02":
              this.$refs.grdDetail02.saveData();          
            break;  
            case "btnDeleteDetail02":
              this.$refs.grdDetail02.deleteRows();
            break;  
            
          } 
          
          break;        
      }
    },


      async onReport(PK, TAC_ABPL_PK) {
        let p_param = [PK];
        let report_no = "01";
        let report_path = "";
        let report_name = "";      
        let excel = [];


        switch(report_no) { 
          case "01": {
            report_path = "report/CS/70/rpt_CS90050_01.xlsx"; 
            report_name = "rpt_CS90050_01.xlsx"; 


            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                  { range: "A1:P3", proc: "CW_RPT_BUSPLACE_INFO", params: [TAC_ABPL_PK]  },//header
                  { range: "A5:P17", proc: "CW_RPT_CS90050_01_1_NOCACHE", params: [...p_param]  },//master
                ],
                insertRows: [
                  {                      
                    startRow: 15, proc: "CW_RPT_CS90050_01_2_NOCACHE", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification(
              "danger",
              this.$t("please_select_report"),
              "",
              4000
            );
          return;
        }

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel)  } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {
          
          this.showNotification(
            "danger",
            this.$t("fail_to_export_report"),
            "",
            4000
          );
        }

      },

  },
};
</script>
