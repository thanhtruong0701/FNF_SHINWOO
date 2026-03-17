
<template>
  <v-container fluid class="pa-0" v-resize="onResize">
     
    <v-row dense align="center" justify="center">
     
     
     <v-col :cols="colum">
       <BaseSelect :label="$t('item_group')" v-model="fItemGrp" :lstData="lstItemGrp" item-text="TEXT" item-value="PK" :text_all="$t('all')" />
     </v-col>
          
     <v-col :cols="colum">
       <BaseInput v-model="fasset" :label="$t('item')" />
     </v-col>

     <v-col :cols="colum">
       <BaseSelect :label="$t('interface_status')"  :lstData="interfaceStatus" item-text="text" item-value="value" v-model="selectedInterFaceStatus"  />
     </v-col>
    
     <v-col :cols="colum">  <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdMaster.loadData()" /></v-col>
     <v-col :cols="colum"> <BaseButton icon_type="interface" :btn_text="$t('interface')" @onclick="onConfirmInterface" /></v-col>
   
    
   </v-row>

   <v-row dense align="center" justify="center">
        <v-col cols="12">
            <DataGridView ref="grdMaster" 
                :header="[
                          { dataField: 'GRP_CD', caption: $t('group_code'), allowEditing: false, }, 
                          { dataField: 'GRP_NM', caption: $t('group_name'), allowEditing: false,  }, 
                          { dataField: 'ITEM_CODE', caption: $t('item_code'), allowEditing: false, }, 
                          { dataField: 'ITEM_NAME', caption: $t('item_name'), allowEditing: false, }, 
                          { dataField: 'UOM', caption: $t('uom'), allowEditing: false, }, 
                          { dataField: 'INTERFACE_YN', caption: $t('interface_yn'), allowEditing: false, }, 
                          { dataField: 'INF_SEQ', caption: $t('inf_seq'), allowEditing: false,  }, 
                          { dataField: 'INF_RETURN_STATUS', caption: $t('inf_return_status'), allowEditing: false,  }, 
                          { dataField: 'INTERFACE_BY', caption: $t('interface_by'), allowEditing: false,  }, 
                          { dataField: 'INTERFACE_DATE', caption: $t('interface_date'), allowEditing: false,  }, 
                          { dataField: 'PK', caption: $t('pk'), allowEditing: false, visible: false, },
                        ]" 
                sel_procedure="LG_SEL_96110020_INF_1" 
                select_mode="Multiple"
                :filter_paras="[  fItemGrp,
                                  fItem,
                                  selectedInterFaceStatus
                                ]" 
                  :max_height="gridHeight"  
                  @is_process="isProcessing = $event"  
              />
        </v-col>
    </v-row>
       
       <div style="display:none"> 
           <v-row dense align="center" justify="center">
                <v-col cols="12">
                  <DataGridView ref="grdMaster_insert" 
                      :header="[
                                { dataField: 'GRP_CD', caption: $t('group_code'), allowEditing: false, }, 
                                { dataField: 'GRP_NM', caption: $t('group_name'), allowEditing: false,  }, 
                                { dataField: 'ITEM_CODE', caption: $t('item_code'), allowEditing: false,}, 
                                { dataField: 'ITEM_NAME', caption: $t('item_name'), allowEditing: false, }, 
                                { dataField: 'UOM', caption: $t('uom'), allowEditing: false, }, 
                                { dataField: 'INTERFACE_YN', caption: $t('interface_yn'), allowEditing: false,  }, 
                                { dataField: 'INF_RETURN_STATUS', caption: $t('inf_return_status'), allowEditing: false,  }, 
                                { dataField: 'INTERFACE_BY', caption: $t('interface_by'), allowEditing: false, }, 
                                { dataField: 'INTERFACE_DATE', caption: $t('interface_date'), allowEditing: false, }, 
                                { dataField: 'PK', caption: $t('pk'), allowEditing: false, visible: false, },
                              ]" 
                      sel_procedure="LG_SEL_96110020_INF_1" 
                      upd_procedure="LG_UPD_96110020_INF_RESULT" 
                      :update_paras="['TLG_IT_ITEMGRP_PK'       ,
                                      'PK'          ,
                                      'ITEM_CODE'              ,
                                      'ITEM_NAME'               ,
                                      'ITEM_LNAME'              ,
                                      'ITEM_FNAME'              ,
                                      'UOM'                     ,
                                      'INF_RETURN_STATUS']"
                      select_mode="Multiple"
                      :filter_paras="[ fItemGrp,
                                        fItem,
                                        selectedInterFaceStatus,
                                      ]" 
                        :max_height="gridHeight" 
                        @is_process="isProcessing = $event"  
                      />
                </v-col>
            </v-row>
       </div>
 
<confirm-dialog  ref="confirmDialog"   @onConfirm="OnInterface"  ></confirm-dialog>
</v-container>
</template>

<script>

const filterDeep = require('deepdash/filterDeep');

export default {
  layout: "default",
  middleware: "user",
  components: {
    
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
  },

  props: {
    //btn_type: null ⇔ default || icon || text
    display_sample: {
      type: Boolean,
      default: false,
    },

    __main__: {
      type: Boolean,
      default: true,
    },
  },

  data: () => ({
    fCompanyPK: null,
    fDept: null,
    fItemGrp: null,
    fItem: null,
    fUseDateFROM: null,
    fUseDateTo: null,

    fasset: null,
    fStatus: null,
    fProject: null,
    fLocation: null,

    lstCompany: [],
    lstDept: [],
    lstItemGrp: [],
    lstItem: [],
    lstStatus: [],
    lstProject: [],
    lstLocation: [],

    selectpk: null,
    colum: 2,
    l_return_status: "TEST",
    selectedInterFaceStatus: "",
  }),

  computed: 
  {
    user() 
    {
      return this.$store.getters["auth/user"];
    },
    //---------------------------------------
    gridHeight() 
    {
        return this._calculateHeight(this.parentHeight, 80)
    },
    //----------------------------------------
    interfaceStatus() {
      return [
        { value: "ALL", text: this.$t('all') },
        { value: "SUCCESS", text: this.$t('success') },
        { value: "FAIL", text: this.$t('fail') },
        { value: "NOT INTERFACE", text: this.$t('not_interface') }
      ]
    }
    //-------------------------------------------

  },

  mounted() {
    this.bodyInnit();

    if (this.display_sample == true) {
      this.colum = 6;
    } else {
      this.colum = 2;
    }
  },

  watch: {
    fCompanyPK(value) {
      this.loadDept();
    },
    fItemGrp(val) {
      this.loadItems();
    },
  },

  methods: {
    async bodyInnit() {
      this.isProcessing = true;
      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);

      const dso2 = {
        type: "list",
        selpro: "LG_SEL_96110020_inf_GRP",
        para: ["90"],
      };
      this.lstItemGrp = await this._dsoCall(dso2, "select", false);

      this.isProcessing = false;

      if (this.lstItemGrp.length > 0) {
        this.fItemGrp = this.lstItemGrp[0].PK;
        this.loadItems();
      }

      if (this.lstCompany.length > 0) {
        this.fCompanyPK = this.lstCompany[0].PK;
        //this.loadDept();
      }

      this.getListCodes();
    },

    async loadDept() {
      this.isProcessing = true;
      let param = [this.fCompanyPK];
      const dso = {
        type: "list",
        selpro: "LG_SYS_SEL_DEPT",
        para: param,
      };
      this.lstDept = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    async loadItems() {
      this.isProcessing = true;
      let param = [this.fItemGrp];
      const dso = {
        type: "list",
        selpro: "LG_SYS_SEL_ITEM",
        para: param,
      };
      this.lstItem = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(
        ["LGPR1020", "LGIN0220"],
        this.user.TCO_COMPANY_PK
      );
      this.lstStatus = lstCommoncode[0];
      this.lstStorageType = lstCommoncode[1];
    },
    //---------------------------------------
    clone(obj) 
    {
        if (null == obj || "object" != typeof obj) return obj;
        var copy = obj.constructor();
        for (var attr in obj) {
            if (obj.hasOwnProperty(attr)) copy[attr] = obj[attr];
        }
        return copy;
     },
    //----------------------------------------
    safeXMLValue(value) 
    {
        let s = value.toString();
        //s = s.replace(/&/g, ' ');
        /*	s = s.replace('/\&/g', '&amp;');
              s = s.replace('/\"/g', '&quot;');
              s = s.replace('/</g', '&lt;');
              s = s.replace('/>/g', '&gt;');
              */
        return s;
    },
    //----------------------------------------
    initobjInvoice_D() 
    {
        this.objInvoice_D = {
                          ITEM:
                          { 
                            ITEM_PK: "",
                            ITEM_CODE: "",
                            ITEM_NAME: "",
                            GRP_CD: "",
                            GRP_NM: "",
                            UOM: ""	
                            
                          }
                    };
    },
    //----------------------------------------
    objectToXml(obj)
     {
                let xml = "";
                for (let prop in obj) {
                    if (!obj.hasOwnProperty(prop)) {
                        continue;
                    }
                    if (obj[prop] == undefined) continue;
                    xml += "<" + prop + ">";
          
                    if (typeof obj[prop] == "object")
                        xml += this.objectToXml(new Object(obj[prop]));
                    else xml += obj[prop];
                    xml += "</" + prop + ">";
                }

                return xml;
    },
    //----------------------------------------
    handleReturnedCode(data) {},
    //----------------------------------------
    convertHtmlCode(sText) 
    {
        if (sText != null || sText == "") {
            return this.replaceAllExt(this.replaceAllExt(sText, "&", "&#38;"), '"', "&#34;");
        } else {
            return "";
        }
    },
    //----------------------------------------
    replaceAllExt(strOgr, search, replacement) 
    {
        var target = strOgr.toString();
        return target.replace(new RegExp(search, "g"), replacement);
    },
    //----------------------------------------
    onConfirmInterface()
    {
      this.$refs.confirmDialog.showConfirm(
          this.$t("do_you_want_interface"),
          "warning"
        );
    },
    //----------------------------------------
    async OnInterface() 
    {
            
            this.$refs.grdMaster_insert.Clear();
            let xmlStr = "";
            let xmlPro = "";
            let arg_XmlStr = "";
            var soapRequest = '<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:inf="http://grpeccmm.esp.com/infkib"> ' +
            '<soapenv:Header/> ' +
            '<soapenv:Body> ' +
            '  <inf:MT_GRP_MM1740_Con> ' +
            '	<Header> ' +
            '     <zInterfaceId/> ' +
                    '     <zConSysId/>' +
            '     <zProSysId/>' +
            '     <zUserId/> ' +
                    '     <zPiUser/> ' +
                    '     <zTimeId/> ' +
                    '       </Header> ' +
                    '        <Body> ' ;
            this.initobjInvoice_D();
            var arrRowSelected =  this.$refs.grdMaster.getSelectRowsData();
            for(var i = 0; i < arrRowSelected.length; i++)
            {
                this.LST_PK += arrRowSelected[i].PK + (i<(arrRowSelected.length-1) ? "," : "");
                this.objInvoice_D.ITEM.ITEM_PK = this.convertHtmlCode(arrRowSelected[i].PK);
                this.objInvoice_D.ITEM.ITEM_CODE = this.convertHtmlCode(arrRowSelected[i].ITEM_CODE);
                this.objInvoice_D.ITEM.ITEM_NAME = this.convertHtmlCode(arrRowSelected[i].ITEM_NAME);
                this.objInvoice_D.ITEM.GRP_CD = this.convertHtmlCode(arrRowSelected[i].GRP_CD);
                this.objInvoice_D.ITEM.GRP_NM = this.convertHtmlCode(arrRowSelected[i].GRP_NM);
                this.objInvoice_D.ITEM.UOM = this.convertHtmlCode(arrRowSelected[i].UOM);
                xmlPro = xmlPro + this.objectToXml(this.objInvoice_D);
                xmlPro=xmlPro.replace("</ITEM>","</HEADER>");
			          xmlPro=xmlPro.replace("<ITEM>","<HEADER>");

                  let insertRow = {};
                    insertRow.TLG_IT_ITEMGRP_PK  = arrRowSelected[i].TLG_IT_ITEMGRP_PK ;
                    insertRow.PK                 = arrRowSelected[i].PK    ;       
                    insertRow.ITEM_CODE          = arrRowSelected[i].ITEM_CODE;               
                    insertRow.ITEM_NAME          = arrRowSelected[i].ITEM_NAME;         
                    insertRow.ITEM_LNAME         = arrRowSelected[i].ITEM_LNAME;               
                    insertRow.ITEM_FNAME         = arrRowSelected[i].ITEM_FNAME;                 
                    insertRow.UOM 	             = arrRowSelected[i].UOM ;
                   this.$refs.grdMaster_insert.addRowStruct(insertRow);

            }
            xmlPro = this.safeXMLValue(xmlPro);
            xmlStr = xmlStr + xmlPro;
            xmlStr = xmlStr + "</Body>"; 
              xmlStr = soapRequest + xmlStr + '</inf:MT_GRP_MM1740_Con>' +
              '</soapenv:Body>' +
            '</soapenv:Envelope>';
            console.log(xmlStr);
            arg_XmlStr =  xmlStr ;
            //return;
            //const res = await this.$axios.$post("wsdl/sap", { xml_str:arg_XmlStr,url:'http://infheaidrdb01.kolon.com:51000/XISOAPAdapter/MessageServlet?senderParty=&senderService=INF_KIB_QAS&receiverParty=&receiverService=&interface=SI_GRP_MM1740_SO&interfaceNamespace' });
            const res = await this.$axios.$post("wsdl/sap", { xml_str:arg_XmlStr,url:'http://grpeai.kolon.com:50000/XISOAPAdapter/MessageServlet?senderParty=&senderService=INF_KIB_PRD&receiverParty=&receiverService=&interface=SI_GRP_MM1740_SO&interfaceNamespace=http://grpeccmm.esp.com/infkib' });
        
            if(res.success){
              this.showNotification('success', 'Interfce ok', "");
              this.l_return_status = "success"; 
              await this.UpdateInfStatus();
            }else{
              this.showNotification('danger', 'Interfce error', res.status);
              this.l_return_status = "fail"; 
              await this.UpdateInfStatus();
            }
     },
    //----------------------------------------
    async UpdateInfStatus() 
    {
         this.$refs.grdMaster_insert.setValueColumn("INF_RETURN_STATUS", this.l_return_status,true);
        //this.$refs.dataGrid_insert.setValueColumn("SEND_INF_STATUS1", this.l_SEND_status,true);
          this.$refs.grdMaster_insert.setValueColumn("_rowstatus", "i",true);
          this.$refs.grdMaster_insert.saveData();
    },
    //----------------------------------------
  },
};
</script>

<style>
</style>
