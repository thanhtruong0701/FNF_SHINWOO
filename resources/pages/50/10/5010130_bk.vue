<template>
<DefaultLayout ref="masterLayout" :title-detail="$t('Asset Entry')" @onHideDetail="$refs.grdMaster.loadData()">
   <template v-slot:masterFillter>
    <v-row :column="$vuetify.breakpoint.mdAndDown" :disabled="isProcessing" align-content-md>
      <v-col :cols="colum">
        
      </v-col>
     
      <v-col :cols="colum">
        <BaseSelect :label="$t('item_group')" v-model="fItemGrp" :lstData="lstItemGrp" item-text="TEXT" item-value="PK" :text_all="$t('all')" />
      </v-col>
           
      <v-col :cols="colum">
        <BaseInput v-model="fasset" :label="$t('item')" />
      </v-col>

      <v-col :cols="colum">
        <BaseSelect :label="$t('status')" v-model="fStatus" :lstData="lstStatus" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
      </v-col>
     
      <v-col :cols="colum">  <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdMaster.loadData()" /></v-col>
      <v-col :cols="colum"> <BaseButton icon_type="interface" :btn_text="$t('interface')" @onclick="OnInterface()" /></v-col>
    
     
    </v-row>
  </template>

  <template v-slot:masterBody="{ DataLayout }">
    <DataGridView ref="grdMaster" 
         :header="[
                  { dataField: 'SO_NO', caption: $t('so_no'), allowEditing: false, }, 
                  { dataField: 'ORDER_DT', caption: $t('order_dt'), allowEditing: false, visible: !display_sample, }, 
                  { dataField: 'ITEM_CODE', caption: $t('item_code'), allowEditing: false, visible: !display_sample, }, 
                  { dataField: 'ITEM_NAME', caption: $t('item_name'), allowEditing: false, }, 
                  { dataField: 'UOM', caption: $t('uom'), allowEditing: false, }, 
                  { dataField: 'INTERFACE_YN', caption: $t('interface_yn'), allowEditing: false, visible: !display_sample, }, 
                  { dataField: 'INTERFACE_BY', caption: $t('interface_by'), allowEditing: false, visible: !display_sample, }, 
                  { dataField: 'INTERFACE_DATE', caption: $t('interface_date'), allowEditing: false, visible: !display_sample, }, 
                  { dataField: 'PK', caption: $t('pk'), allowEditing: false, visible: false, },
                ]" 
         sel_procedure="LG_SEL_5010120_2_NOCACHE" 
         select_mode="Multiple"
         :filter_paras="[ fItemGrp,
                          fItem,
                         
                        ]" 
          :max_height="
          display_sample
            ? DataLayout.masterBodyHeight - 150
            : DataLayout.masterBodyHeight
        " @is_process="isProcessing = $event"  />
  </template>

  <template v-slot:detailData="{ DataLayout }">
    <F961100201 ref="entry" v-model="selectpk" />
  </template>
</DefaultLayout>
</template>

<script>
import DefaultLayout from "@/components/control/DefaultLayout";

import F961100201 from "@/pages/96/11/961100201";

export default {
  layout: "default",
  middleware: "user",
  components: {
    DefaultLayout,
    F961100201,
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
    objInvoice_M: null,
    objInvoice_D: null,
    lstCompany: [],
    lstDept: [],
    lstItemGrp: [],
    lstItem: [],
    lstStatus: [],
    lstProject: [],
    lstLocation: [],

    selectpk: null,
    colum: 2,
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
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
                    this.loadDept();
                  }

                  this.getListCodes();
            },
            clone(obj) {
                  if (null == obj || "object" != typeof obj) return obj;
                  var copy = obj.constructor();
                  for (var attr in obj) {
                      if (obj.hasOwnProperty(attr)) copy[attr] = obj[attr];
                  }
                  return copy;
            },

            safeXMLValue(value) {
                let s = value.toString();
                //s = s.replace(/&/g, ' ');
                /*	s = s.replace('/\&/g', '&amp;');
                      s = s.replace('/\"/g', '&quot;');
                      s = s.replace('/</g', '&lt;');
                      s = s.replace('/>/g', '&gt;');
                      */
                return s;
            },
            initobjInvoice_D() {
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
            objectToXml(obj) {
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
           handleReturnedCode(data) {},

          convertHtmlCode(sText) {
              if (sText != null || sText == "") {
                  return this.replaceAllExt(this.replaceAllExt(sText, "&", "&#38;"), '"', "&#34;");
              } else {
                  return "";
              }
          },

          replaceAllExt(strOgr, search, replacement) {
              var target = strOgr.toString();
              return target.replace(new RegExp(search, "g"), replacement);
          },
          /************************************************************** */
          async OnInterface() 
          {
            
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
             for(var i = 0; i < arrRowSelected.length; i++){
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
            const res = await this.$axios.$post("wsdl/sap", { xml_str:arg_XmlStr,url:'http://infheaidrdb01.kolon.com:50000/XISOAPAdapter/MessageServlet?senderParty=&senderService=INF_KIB_DEV&receiverParty=&receiverService=&interface=SI_GRP_MM1740_SO&interfaceNamespace=http://grpeccmm.esp.com/infkib' });
            if(res.success){
              this.showNotification('success', 'Interfce ok', "")
            }else{
              this.showNotification('danger', 'Interfce error', res.status)
            }
            //}
        },

        OnSuccessCall(response) {
            let xmlDoc = $.parseXML(response);
            let xml = $(xmlDoc);
           // let obj = $.parseJSON(xml.text());
            alert(xml.text());
            //this.txtTei_Einvoice_M_PK = obj.result;
           // this.txtInvoice_No = obj.Invoice_no;
            //this.txtCheckCodeList =  obj.Check_Code;
            //this.txtInvoice_No_Count = obj.Count_EInvoice;
           /* if (obj.Count_EInvoice == "") {
                this.txtInvoice_No_Count = this.$refs.gridMaster.getSelectedRows().length;
            } else {
                this.txtInvoice_No_Count = obj.Count_EInvoice;
            }
            this.txtTac_Crca_PK = obj.TAC_CRAC_PK;
            this.insertInvoiceNoEI();*/
        },

        OnErrorCall(response) {
            let xmlDoc = $.parseXML(response);
            let xml = $(xmlDoc);
            alert(xml.text());
          //  let obj = $.parseJSON(xml.text());
            /*this.txtTei_Einvoice_M_PK = obj.result;
            this.txtInvoice_No = obj.Invoice_no;
            if (obj.Count_EInvoice == "") {
                this.txtInvoice_No_Count = this.$refs.gridMaster.getSelectedRows().length;
            } else {
                this.txtInvoice_No_Count = obj.Count_EInvoice;
            }
            this.txtTac_Crca_PK = obj.TAC_CRAC_PK;
            this.insertInvoiceNoEI();*/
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

    masterCellDblClickData(obj) {
      let data = obj.data
      try {
        if (this.__main__ == true) {
          this.$refs.masterLayout.showDetail();
        }
        this.$nextTick(() => {
          this.selectpk = data.PK;
        });
        this.$emit("selectpk", data.PK);
      } catch {}
    },
  },
};
</script>

<style>
</style>
