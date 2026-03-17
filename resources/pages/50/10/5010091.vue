<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">

              <v-row align="center" justify="space-between" no-gutters>               
                <v-col md="12">
                  <v-card class="pa-2 py-0 rounded" outlined tile>
                     <v-row align="center" justify="space-between" >
                        <v-col md="2" class="pt-3">
                          <v-select
                              v-model="modelSearch.P_FACTORY"
                              :label="$t('factory')"
                              :items="dataList.lstFactory"
                              item-value="PK"
                              item-text="TEXT"                              
                              dense
                              cache-items
                              hide-details
                          />
                        </v-col>                        
                        <v-col md="2"  class="pt-3">
                          <BaseDatePicker :label="$t('order_date_from')" v-model="modelSearch.P_FROM_DT" default />                                                                     
                        </v-col>
                        <v-col md="2"  class="pt-3">
                          <BaseDatePicker :label="$t('order_date_to')" v-model="modelSearch.P_TO_DT" default />                                                           
                        </v-col>
                         <v-col md="2"  class="pt-3">
                           <BaseDatePicker :label="$t('expect_delivery_date_from')" v-model="modelSearch.P_EXP_FROM_DT" />                                                                              
                        </v-col>
                        <v-col md="2"  class="pt-3">
                          <BaseDatePicker :label="$t('expect_delivery_date_to')" v-model="modelSearch.P_EXP_TO_DT" />                                                                                      
                        </v-col>  
                        <v-col md="2" class="pt-3">
                          <v-select
                              v-model="modelSearch.P_BAL"
                              :label="$t('balance')"
                              :items="dataList.lstBalance"
                              item-value="PK"
                              item-text="TEXT"
                              dense
                              cache-items
                              hide-details
                          />
                        </v-col>                     
                     </v-row>
                    <v-row align="center" justify="space-between" > 
                      <v-col md="2" class="pt-0">
                        <v-text-field
                          v-model="modelSearch.P_SLIP_NO"
                          :label="$t('so_no')"                   
                          clearable
                          dense
                          hide-details
                        />
                      </v-col>
                      <v-col md="1" class="pt-0">
                        <v-select
                          v-model="modelSearch.P_CANCEL_YN"
                          :label="$t('cancel_yn')"
                          item-value="PK"
                          item-text="TEXT"
                          :items="dataList.lstYESNO"                    
                          dense
                          hide-details                    
                        />
                      </v-col> 
                      <v-col md="1" class="pt-0">
                        <v-row justify="end" class="mr-1"> 
                              <BaseButton icon_type="cancel" :btn_text="$t('cancel')" :disabled="isProcessing" @onclick="onClickButton('btnCancel')" v-show="modelSearch.P_CANCEL_YN!='Y'" />
                              <BaseButton icon_type="process" :btn_text="$t('uncancel')" :disabled="isProcessing" @onclick="onClickButton('btnUnCancel')" v-show="modelSearch.P_CANCEL_YN=='Y'" />                                                                                              
                        </v-row> 
                      </v-col> 

                      <v-col md="4" class="pt-0">
                                  <v-text-field
                                    :label="$t('consignor')"
                                    v-model="modelSearch.P_BILL_TO_CODE"
                                    @dblclick="onClickLabel('CUSTOMER01')"
                                    readonly
                                    dense
                                    hide-details
                                  >
                                    <template v-slot:append>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon
                                            v-on="on"
                                            :color="currentTheme"
                                            @click="onClickLabel('CUSTOMER01')"
                                            >mdi-window-restore</v-icon
                                          >
                                        </template>
                                      </v-tooltip>
                                      <v-tooltip bottom>
                                        <template v-slot:activator="{ on }">
                                          <v-icon
                                            v-on="on"
                                            :color="currentTheme"
                                            @click="onClearDeliTo"
                                            >mdi-eraser</v-icon
                                          >
                                        </template>
                                      </v-tooltip>
                                    </template>
                                  </v-text-field>
                      </v-col>                                
                                
                      <v-col md="2" class="pt-0">
                        <v-select                
                          :label="$t('close_yn')"
                          v-model="modelSearch.P_CLOSE_YN"                   
                          item-value="PK"
                          item-text="TEXT"
                          :items="dataList.lstYESNO"               
                          dense
                          cache-items
                          hide-details

                        />
                      </v-col> 
                       <v-col md="2" class="pt-0"  align="center">
                          <i style="color:red; ">{{$t('rows')}} : {{this.returnRows}}  </i>    
                      </v-col>     
                                                                              
                    </v-row>                    
                  </v-card>
                  <v-card class="pa-2 py-0 rounded" outlined tile> 
                    <v-row>                                            
                          <v-col md="2" class="pt-3">
                            <BaseDatePicker
                              :label="$t('deli_date')"
                              v-model="modelSet.deli_date"
                              default
                            >                          
                            <template v-slot:append>
                                    <BaseButton icon_type="set" onlyIcon @onclick="onSetGrid('DELI_DATE')" />
                            </template>
                                 
                            </BaseDatePicker>       
                          </v-col>  
                         
                          <v-col md="2" class="pt-3">
                            <BaseInput
                                  v-model="modelSet.vehicle"
                                  :label="$t('vehicle')"                     
                                >                           
                                <template v-slot:append>
                                    <BaseButton icon_type="set" onlyIcon @onclick="onSetGrid('VEHICLE_NO')" />
                                </template>
                            </BaseInput>
                          </v-col>                           
                          <v-col md="2" class="pt-3">
                            <BaseInput
                                  v-model="modelSet.deli_loc"
                                  :label="$t('deli_loc')"                                                       
                                 >                           
                                <template v-slot:append>
                                    <BaseButton icon_type="set" onlyIcon @onclick="onSetGrid('DELI_LOC')" />
                                </template>
                            </BaseInput>                          
                          </v-col>                                                           
                          
                          <v-col md="2" class="pt-3">  
                            <v-row justify="end" class="mr-1"> 
                              <BaseButton icon_type="process" :btn_text="$t('make_deli')" :disabled="isProcessing" @onclick="onClickButton('btnMakeDeli')"/> 
                              <BaseButton icon_type="view" :btn_text="$t('view_slip')" :disabled="isProcessing" @onclick="onClickButton('btnViewSlip')"/>                                                                                             
                             </v-row> 
                          </v-col>
                           
                          <v-col md="4" class="pt-3">  
                              <v-row justify="end" class="mr-1"> 
                                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')"/>                                   
                                  <BaseButton icon_type="print" :btn_text="$t('print')" :disabled="isProcessing" @onclick="onClickButton('btnPrint')"/>                                                                           
                                  <BaseButton icon_type="save" :btn_text="$t('update_data')" :disabled="isProcessing" @onclick="onClickButton('btnSave')"/>
                              </v-row>                                                                                                  
                          </v-col>
                        </v-row>
                  </v-card> 
                </v-col>
              </v-row>              
              <v-row align="center" justify="space-between" class="pa-0">
                <v-col cols="12" class="pt-0">
                  <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="LG_SEL_5010091"
                    upd_procedure="LG_UPD_5010091"
                    select_mode="Multiple"
                    :auto_load="false"
                    :max_height="limitHeight"
        		        @setDataSource="setDataSourced"

                    :filter_paras="[
                          this.modelSearch.P_FACTORY,
                          this.modelSearch.P_FROM_DT,
                          this.modelSearch.P_TO_DT,
                          this.modelSearch.P_SLIP_NO,                         
                          this.modelSearch.P_BILL_TO_CODE,
                          this.modelSearch.P_BAL,
                          this.modelSearch.P_EXP_FROM_DT,
                          this.modelSearch.P_EXP_TO_DT,
                          this.modelSearch.P_CLOSE_YN,
                          this.modelSearch.P_CANCEL_YN                           
                      ]"                   
                    :update_paras="[
                        'CLOSE_YN','CANCEL_YN','ORDER_DT','SLIP_NO','ORD_QTY','OUT_QTY','PREPARE_QTY','ITEM_CODE','ITEM_NAME',
                        'PARTNER_NAME','SUPPLIER','UNIT_PRICE','TOTAL_AMOUNT','EXPECT_DELI_DT','DELI_BAL','DELI_REQ','DELI_DATE',
                        'VEHICLE_NO','REASON_NON_DELIVERY','DELI_LOC','TLG_SA_SALEORDER_D_PK','ITEM_PK','TLG_SA_SALEORDER_M_PK',
                        'OPER_SEQ','UPDATE_TYPE'
                      ]"
                  :header="[                   
                    {dataField: 'CLOSE_YN',caption: this.$t('close_yn'), allowEditing: false, dataType: 'checkBox', fixed: true },   
                    {dataField: 'CANCEL_YN',caption: this.$t('cancel_yn'), allowEditing: false, dataType: 'checkBox', fixed: true }, 
                    {dataField: 'ORDER_DT',caption: this.$t('order_date'), allowEditing: false, dataType: 'date', fixed: true }, 
                    {dataField: 'SLIP_NO',caption: this.$t('order_no'), allowEditing: false, fixed: true},  
                    {dataField: 'ORD_QTY',caption: this.$t('order_qty'), allowEditing: true, formatFloat:'0' }, 
                    {dataField: 'OUT_QTY',caption: this.$t('approve_qty'), allowEditing: true, formatFloat:'0' }, 
                    {dataField: 'PREPARE_QTY',caption: this.$t('not_approve_qty'), allowEditing: true, formatFloat:'0' }, 
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false }, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },       
                    {dataField: 'PARTNER_NAME',caption: this.$t('customer'), allowEditing: false },  
                    {dataField: 'SUPPLIER',caption: this.$t('supplier'), allowEditing: false },                      
                    {dataField: 'UNIT_PRICE',caption: this.$t('unit_price'), allowEditing: true, formatFloat:'2' },                      
                    {dataField: 'TOTAL_AMOUNT',caption: this.$t('total_amount'), allowEditing: true, formatFloat:'0' }, 
                    {dataField: 'EXPECT_DELI_DT',caption: this.$t('expected_deli_date'), allowEditing: true, dataType: 'date' }, 
                    {dataField: 'DELI_BAL',caption: this.$t('deli_bal'), allowEditing: false, formatFloat:'0', bgColor: '#CCCCCC' }, 
                    {dataField: 'DELI_REQ',caption: this.$t('make_deli'), allowEditing: true, formatFloat:'0', bgColor: '#FFFF00' }, 
                    {dataField: 'DELI_DATE',caption: this.$t('deli_date'), allowEditing: true, dataType:'date', bgColor: '#FFFF00' },
                    {dataField: 'VEHICLE_NO',caption: this.$t('vehicle_no'), allowEditing: true, bgColor: '#FFFF00' },
                    {dataField: 'REASON_NON_DELIVERY',caption: this.$t('remark'), allowEditing: true, visible:false },                                                                      
                    {dataField: 'DELI_LOC',caption: this.$t('deli_no'), allowEditing: true, bgColor: '#FFFF00'}                                      
                  ]"           
                  />
                </v-col>
              </v-row>
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <alert-dialog ref="alertDialog"></alert-dialog>
    <partner-dialog ref="delitoDialog" @callBackData="mappingPartner" />
    <viewslip ref="viewslipDialog" @callBackData="callBackData" />  />
  </v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from '@/components/dialog/PartnerDialog';
import DatePicker from "@/components/control/DatePicker";
import viewslip from  "@/pages/50/10/5010091_POP01";

export default {
  layout: "default",
  middleware: "user",

  components: {
    "date-picker": DatePicker,
    'partner-dialog' : PartnerDialog,
    ConfirmDialog,
    AlertDialog,
    viewslip
  },
  data: () => ({
    dataList: {
      lstFactory: [],
      lstBalance: [],
      lstYESNO: []
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,
    txtCheckSeq: "",
    flag_make_deli: 0,
    returnRows : 0,
       
    modelSet: {  
      deli_date: "",
      vehicle:"",
      deli_loc: ""     
    },
    modelSearch:{
      P_BILL_TO_CODE:"",
      P_FACTORY: "",
      P_BAL: "",
      P_TCO_BUSPARTNER_PK: "",
      P_FROM_DT: "",
      P_TO_DT: "",
      P_EXP_FROM_DT: "",
      P_EXP_TO_DT: "",
      P_CANCEL_YN: "",
      P_SLIP_NO: "",
      P_CLOSE_YN: ""
    },
    format:{
      qty01: "###,###,###.00",
      ratio01: "###,###,###.00",
      price01: "###,###,###.00"
    },
    dataGrid2: [],


    objClick: "",
    
    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */ 
    this.LG_SYS_GET_FACTORY([this.user.PK, "6"]); 
    this.dataList.lstBalance = [{PK:">0", TEXT: ">0"},{PK:"=0", TEXT: "=0"},{PK:"ALL", TEXT: "All"}];
    this.modelSearch.P_BAL = ">0";
    this.dataList.lstYESNO = [{PK:"Y", TEXT: "Y"},{PK:"N", TEXT: "N"},{PK:"", TEXT: "All"}];
    this.modelSearch.P_CLOSE_YN = "N";
    this.modelSearch.P_CANCEL_YN = "N";
    // let today = new Date();
    // this.modelSet.INPUT_DATE = this._CurrentDate("-");

    // this.modelSearch.P_FROM_DT = null;
  },


  watch: {
    chkCheckAll1(value)
    {
     
    }
  },
  mounted() {
  
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 350;
    }
  },
  methods: {

    callBackData(obj) {        
        if (obj == 1)
        {
          this.$refs.grdDetail01.loadData();       
        }       
    },

    onClearDeliTo()
    {      
      this.modelSearch.P_TCO_BUSPARTNER_PK = '';
      this.modelSearch.P_BILL_TO_CODE = '';     
    },

    setDataSourced() {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
      if (this.flag_make_deli == 1) {
        this.flag_make_deli = 0;
        this.onMakeDeli();
      }
    },

    mappingPartner(item) {      
      if(item){    
        if (this.CustomerType == 'CUSTOMER01')
        {
          this.modelSearch.P_TCO_BUSPARTNER_PK = item.PK;        
          this.modelSearch.P_BILL_TO_CODE = item.PARTNER_ID;
        }               
      }
    },

    onClickLabel(obj){
      switch(obj){
        case 'CUSTOMER01':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;      
      }
    },
    onSetGrid(obj) {
            let isUpdate = false;
            let colindex1 = obj;
            let updateValue1 = "";
            switch(obj)
            {
              case "DELI_DATE":
                  updateValue1 = this.modelSet.deli_date;                 
              break;             
              case "VEHICLE_NO":
                  updateValue1 = this.modelSet.vehicle;   
              break;
              case "DELI_LOC":
                   updateValue1 = this.modelSet.deli_loc;   
              break;                            
            }
            if (updateValue1  == "")
            {
              this.showNotification("danger", this.$t('please_input_data_beforce_set!'), "");   
              return; 
            }  
            this.$refs.grdDetail01.setCellSelected(
              colindex1,
              updateValue1
            );               
    },

    //-------------------------------------------------------
    onValidate_Cancel()
    {
        if (this.$refs.grdDetail01.getSelectRowsData().length > 0) 
        {
            for (let i = 0; i < this.$refs.grdDetail01.getSelectRowsData().length; i++) 
            {
                                
                    if(Number(this.$refs.grdDetail01.getSelectRowsData()[i].DELI_BAL)<=0)
                    {
                        //alert("there is no remain to cancel at row "+i);
                        this.showNotification("danger", this.$t("there_is_no_remain_to_cancel_at_row") + i, "");
                        return 1;    
                    }
                    if(this.$refs.grdDetail01.getSelectRowsData()[i].CANCEL_YN=='Y')
                    {
                        //alert("The item " +this.$refs.grdDetail01.getSelectRowsData()[i].ITEM_CODE +" at row "+i + " is cancelled");
                        this.showNotification("danger", "The item " +this.$refs.grdDetail01.getSelectRowsData()[i].ITEM_CODE +" at row "+i + " is cancelled", "");
                        return 1;    
                    }               
            }
        }
        else
        {
            //alert("There is no select data to make delivery");
            this.showNotification("danger", this.$t("there_is_no_select_data_to_make_cancel"), "");
                        return 1; 
        }
        return 0;
    },

     //-------------------------------------------------------
    onValidate_unCancel()
    {
        if (this.$refs.grdDetail01.getSelectRowsData().length > 0) 
        {
            for (let i = 0; i < this.$refs.grdDetail01.getSelectRowsData().length; i++) 
            {
                                
                    if(Number(this.$refs.grdDetail01.getSelectRowsData()[i].DELI_BAL)<=0)
                    {
                        //alert("there is no remain to cancel at row "+i);
                        this.showNotification("danger", this.$t("there_is_no_remain_to_cancel_at_row") + i, "");
                        return 1;    
                    }
                    if(this.$refs.grdDetail01.getSelectRowsData()[i].CANCEL_YN=='N')
                    {
                        //alert("The item " +this.$refs.grdDetail01.getSelectRowsData()[i].ITEM_CODE +" at row "+i + " is cancelled");
                        this.showNotification("danger", "The item " +this.$refs.grdDetail01.getSelectRowsData()[i].ITEM_CODE +" at row "+i + " has not cancelled yet", "");
                        return 1;    
                    }               
            }
        }
        else
        {
            //alert("There is no select data to make delivery");
            this.showNotification("danger", this.$t("there_is_no_select_data_to_make_uncancel"), "");
            return 1; 
        }
        return 0;
    },
 
    onValidate_Data()
    {
        if (this.$refs.grdDetail01.getSelectRowsData().length > 0)
        {
            for (let i = 0; i < this.$refs.grdDetail01.getSelectRowsData().length; i++) 
            {              
                    if(!this._hasValue(this.$refs.grdDetail01.getSelectRowsData()[i].DELI_REQ))
                    {
                        //alert("Input make delivery qty at row "+i);
                        this.showNotification("danger", this.$t("input_make_delivery_qty_at_row") + i, "");
                        return 1;    
                    }
                    if(this.$refs.grdDetail01.getSelectRowsData()[i].DELI_REQ ==='0')
                    {
                        this.showNotification("danger", this.$t("input_make_delivery_qty_at_row") + i, "");
                        return 1;    
                    }
                    if(!this._hasValue(this.$refs.grdDetail01.getSelectRowsData()[i].DELI_DATE))
                    {
                        //alert("Input delivery date at row "+i);
                        this.showNotification("danger", this.$t("input_delivery_date_at_row") + i, "");
                        return 1;    
                    }
                    if(!this._hasValue(this.$refs.grdDetail01.getSelectRowsData()[i].VEHICLE_NO))
                    {
                        //alert("Input vehicle no at row "+i);
                        this.showNotification("danger", this.$t("input_vehicle_at_row") + i, "");
                        return 1;    
                    }
                    if(Number(this.$refs.grdDetail01.getSelectRowsData()[i].DELI_BAL)<=0)
                    {
                        //alert("there is no remain to make delivery at row "+i);
                        this.showNotification("danger", this.$t("there_is_no_remain_to_make_delivery_at_row") + i, "");
                        return 1;    
                    }
                    if(this.$refs.grdDetail01.getSelectRowsData()[i].CANCEL_YN==='Y')
                    {
                        //alert("The item " +grdOrder.GetGridData(i,G_ITEM_CODE) +" at row "+i + " is cancelled");
                        this.showNotification("danger", "The item " +this.$refs.grdDetail01.getSelectRowsData()[i].ITEM_CODE +" at row "+i + " is cancelled", "");
                        return 1;    
                    }                 
            }
        }
        else
        {
            this.showNotification("danger", this.$t("there_is_no_select_data_to_make_delivery"), "");
            return 1;             
        }

        return 0;
    },
    
    onProcess(obj)
    {

                let t_imp_seq,t_mon;
                let f_test = new Date();
                t_mon=Number(f_test.getMonth()) + 1;
                                
                t_imp_seq=f_test.getDate()+"-"+t_mon+"-"+f_test.getFullYear()+"-"+f_test.getHours()+"-"+f_test.getMinutes()+"-"+f_test.getSeconds();
                this.txtCheckSeq=t_imp_seq;
                this.$refs.grdDetail01.setCellSelected("OPER_SEQ",this.txtCheckSeq);  
                this.$refs.grdDetail01.setCellSelected("UPDATE_TYPE",obj);  
                if (obj === 'MAKEDELI')
                {
                  this.flag_make_deli=1;
                }
                this.$refs.grdDetail01.saveData(); 
                //alert(obj + this.txtCheckSeq);
               
    },

    //-------------------------------------------------------
    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();        
          break;       
        case "btnViewSlip":         
          // this.$refs.viewslipDialog.P_TCO_BUSPARTNER_PK = this.modelSearch.P_TCO_BUSPARTNER_PK;
           this.$refs.viewslipDialog.dialogIsShow = true;
          break;
        case "btnSave":
          this.objClick = "btnSave";
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        
        case "btnCancel":
          this.objClick = "btnCancel";
          if (this.onValidate_Cancel() === 0)
          {
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_cancel"),"warning");
          }          
          break; 
        case "btnUnCancel":
          this.objClick = "btnUnCancel";
          if (this.onValidate_unCancel() === 0)
          {
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_uncancel"),"warning");
          }          
          break;    
        case "btnMakeDeli":
          this.objClick = "btnMakeDeli";
          if (this.onValidate_Data() === 0)
          {
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_make_delivery"));
          }
          break;   
        case "btnPrint":                  
           this.onReport();           
          break;    

        case "btnAgreeCF":    
          if (this.objClick == "btnSave") {
            this.onProcess('UPDATE');         
          } else if (this.objClick == "btnCancel") {
            this.onProcess('CANCEL');
          } else if (this.objClick == "btnUnCancel") {
            this.onProcess('UNCANCEL');
          } else if (this.objClick == "btnMakeDeli") {
            this.onProcess('MAKEDELI');
          } 
          
          break;        
      }
    },

   
    /*NOTE: */
    
  async onMakeDeli() {
      const dso = {
        type: "process",
        updpro: "LG_PRO_5010091_1",
        para: [this.txtCheckSeq],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success","Information",this.$t("make_delivery_finish"));   
        //this.modelSet.deli_date = "";
      this.modelSet.vehicle = "";
      this.modelSet.deli_loc = "" ; 
      }
    },
     /*NOTE: */
    async LG_SYS_GET_FACTORY(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SYS_GET_FACTORY_GSF20",
        para: _param,
      };
      this.dataList.lstFactory = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstFactory.length > 0) {
        this.modelSearch.P_FACTORY = this.dataList.lstFactory[0]["PK"];        
      }
     // this.onChangeField("lstFactory");
    },

    async onReport() {
        let p_param = [ this.modelSearch.P_FACTORY,
                          this.modelSearch.P_FROM_DT,
                          this.modelSearch.P_TO_DT,
                          this.modelSearch.P_SLIP_NO,                         
                          this.modelSearch.P_BILL_TO_CODE,
                          this.modelSearch.P_BAL,
                          this.modelSearch.P_EXP_FROM_DT,
                          this.modelSearch.P_EXP_TO_DT,
                          this.modelSearch.P_CLOSE_YN,
                          this.modelSearch.P_CANCEL_YN 
                      ];
        let report_no = "01";
        let report_path = "";
        let report_name = "";      
        let excel = [];
        let report_name_ext = "xlsx";        


        switch(report_no) { 
          case "01": {
            report_path = "report/50/10/rpt_5010091_01.xlsx"; 
            report_name = "rpt_CS30010_01." + report_name_ext; 

            excel = [
              //sheet1
              {
                sheet: 1,               
                insertRange: [
                 // { range: "A1:R3", proc: "CW_RPT_COMPANY_INFO", params: [this.modelSearch.P_TCO_COMPANY_PK]  },//header
                 // { range: "A1:Q15", proc: "CW_RPT_CS30010_01_1", params: [...p_param] },//master
                ],
                insertRows: [
                  {                      
                    startRow: 12, proc: "LG_RPT_5010091_01", params: [...p_param], stringColumns: [ "ITEM_CODE","ITEM_NAME"],
                  }
                ],
              },
            ];

            break;
          }

          default: report_path=""; break;
        }

        if(!report_path) {
          this.showNotification("danger", this.$t("please_select_report"), "", 4000 );
          return;
        }

        const res = await this.$axios.$get('/dso/makereport', { responseType: "blob", params:{ template:  report_path ,excel: JSON.stringify(excel), convert: report_name_ext  } }  );
        if(res){
          this._ExcelSaveAs(res, report_name);         
        } else {
          
          this.showNotification("danger",  this.$t("fail_to_export_report"), "",  4000 );
        }

      },

  }
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
